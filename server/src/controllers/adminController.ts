import { Request, Response } from 'express';
import { query, withTransaction } from '../config/db';
import { RouteService } from '../services/routeService';
import { PaymentService } from '../services/paymentService';
import { PlatformSettingsService } from '../services/platformSettingsService';
import { AuthService } from '../services/authService';
import { AuditService } from '../services/auditService';
import { getClientIp } from './authController';

export class AdminController {
  /**
   * Get administrative metrics and overview statistics
   */
  public static async getDashboardStats(req: Request, res: Response) {
    try {
      const customersRes = await query(`SELECT COUNT(*) as count FROM users WHERE role = 'customer'`);
      const totalCustomers = parseInt(customersRes.rows[0].count, 10);

      const driversRes = await query(`SELECT COUNT(*) as count FROM drivers`);
      const totalDrivers = parseInt(driversRes.rows[0].count, 10);

      const pendingDriversRes = await query(`SELECT COUNT(*) as count FROM drivers WHERE approval_status = 'PENDING'`);
      const pendingDrivers = parseInt(pendingDriversRes.rows[0].count, 10);

      const bookingsRes = await query(`SELECT COUNT(*) as count FROM bookings`);
      const totalBookings = parseInt(bookingsRes.rows[0].count, 10);

      const activeRes = await query(
        `SELECT COUNT(*) as count FROM bookings WHERE status IN ('Searching for Auto', 'Driver Assigned', 'Driver Arriving', 'Ride Started')`
      );
      const activeBookings = parseInt(activeRes.rows[0].count, 10);

      const completedRes = await query(
        `SELECT COUNT(*) as count, COALESCE(SUM(estimated_fare), 0) as revenue FROM bookings WHERE status = 'Ride Completed'`
      );
      const completedRides = parseInt(completedRes.rows[0].count, 10);

      const cancelledRes = await query(`SELECT COUNT(*) as count FROM bookings WHERE status = 'Cancelled'`);
      const cancelledRides = parseInt(cancelledRes.rows[0].count, 10);

      // Financials from marketplace payments
      const financials = await PaymentService.getPlatformFinancials();

      // Current fixed fare routes
      const fareRoutes = await RouteService.getAllFareRoutes();

      return res.json({
        success: true,
        data: {
          metrics: {
            totalCustomers,
            totalDrivers,
            pendingDrivers,
            totalBookings,
            activeBookings,
            completedRides,
            cancelledRides,
            totalRevenue: financials.totalGrossVolume,
            ownerCommission: financials.ownerCommissionEarned,
            driverPayouts: financials.driverPayoutsTotal,
            pendingSettlements: financials.pendingSettlementsAmount,
            settledPayouts: financials.settledPayoutsAmount
          },
          financials,
          fareRoutes
        }
      });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
      });
    }
  }

  /**
   * Get all bookings with customer, driver, route, and payment details
   */
  public static async getAllBookings(req: Request, res: Response) {
    try {
      const bookingsRes = await query(
        `SELECT b.*, 
                u.name as customer_name, u.mobile as customer_mobile, u.email as customer_email,
                d.auto_number, d.auto_model,
                du.name as driver_name, du.mobile as driver_mobile,
                p.payment_status, p.payment_method, p.transaction_reference, p.settlement_status,
                p.driver_amount, p.owner_amount
         FROM bookings b
         LEFT JOIN users u ON b.customer_id = u.id
         LEFT JOIN drivers d ON b.driver_id = d.id
         LEFT JOIN users du ON d.user_id = du.id
         LEFT JOIN payments p ON b.id = p.booking_id
         ORDER BY b.created_at DESC`
      );

      return res.json({ success: true, data: bookingsRes.rows });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
      });
    }
  }

    /**
     * Update any booking status
     */
    public static async updateBookingStatus(req: Request, res: Response) {
      try {
        const id = String(req.params.id);
        const { status } = req.body;

        const validStatuses = [
          'Searching for Auto',
          'Driver Assigned',
          'Driver Arriving',
          'Ride Started',
          'Ride Completed',
          'Cancelled'
        ];

        if (!validStatuses.includes(status)) {
          return res.status(400).json({ success: false, error: 'Invalid booking status.' });
        }

        const currentRes = await query(`SELECT id, booking_reference, status FROM bookings WHERE id = $1`, [id]);
        if (currentRes.rows.length === 0) {
          return res.status(404).json({ success: false, error: 'Booking not found.' });
        }
        const prevBooking = currentRes.rows[0];

        const updateRes = await query(
          `UPDATE bookings SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *`,
          [status, id]
        );

        const booking = updateRes.rows[0];

        // Audit log successful administrative override
        await AuditService.logAction({
          adminId: req.user?.id,
          adminEmail: req.user?.email || 'admin@clik2go.in',
          action: 'UPDATE_BOOKING_STATUS',
          targetType: 'booking',
          targetId: id,
          details: {
            bookingReference: booking.booking_reference,
            previousStatus: prevBooking.status,
            newStatus: status
          },
          clientIp: getClientIp(req)
        });

        return res.json({
          success: true,
          message: `Booking status updated to ${status}`,
          data: booking
        });
      } catch (err: any) {
        return res.status(500).json({ success: false, error: err.message });
      }
    }

  /**
   * Get all registered drivers with approval status, auto details, and payout info
   */
  public static async getDrivers(req: Request, res: Response) {
    try {
      const drivers = await query(
        `SELECT d.*, u.name, u.email, u.mobile, u.created_at as registered_at,
                COALESCE(u.status, 'ACTIVE') as account_status,
                u.deletion_requested_at,
                COUNT(b.id) as total_trips,
                COALESCE(SUM(CASE WHEN p.payment_status = 'COMPLETED' THEN p.driver_amount ELSE 0 END), 0) as total_earnings,
                COALESCE(SUM(CASE WHEN p.payment_status = 'COMPLETED' AND p.settlement_status = 'PENDING' THEN p.driver_amount ELSE 0 END), 0) as pending_payout
         FROM drivers d
         JOIN users u ON d.user_id = u.id
         LEFT JOIN bookings b ON d.id = b.driver_id AND b.status = 'Ride Completed'
         LEFT JOIN payments p ON b.id = p.booking_id
         GROUP BY d.id, u.name, u.email, u.mobile, u.created_at, u.status, u.deletion_requested_at
         ORDER BY d.created_at DESC`
      );
      return res.json({ success: true, data: drivers.rows });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
      });
    }
  }

  /**
   * Update driver approval status: 'APPROVED' | 'REJECTED' | 'ACTIVE' | 'SUSPENDED'
   */
  public static async updateDriverApproval(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const validStatuses = ['PENDING', 'APPROVED', 'REJECTED', 'ACTIVE', 'SUSPENDED'];
      const normStatus = (status || '').toUpperCase();

      if (!validStatuses.includes(normStatus)) {
        return res.status(400).json({
          success: false,
          error: `Invalid status. Must be one of: [${validStatuses.join(', ')}]`
        });
      }

      const currentDriverRes = await query(
        `SELECT d.id, d.approval_status, d.auto_number, u.name, u.email
         FROM drivers d
         JOIN users u ON d.user_id = u.id
         WHERE d.id = $1`,
        [id]
      );

      if (currentDriverRes.rows.length === 0) {
        return res.status(404).json({ success: false, error: 'Driver not found.' });
      }
      const prevDriver = currentDriverRes.rows[0];

      const resUpdate = await query(
        `UPDATE drivers SET approval_status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *`,
        [normStatus, id]
      );

      // Audit log successful driver status change
      await AuditService.logAction({
        adminId: req.user?.id,
        adminEmail: req.user?.email || 'admin@clik2go.in',
        action: 'UPDATE_DRIVER_APPROVAL',
        targetType: 'driver',
        targetId: id,
        details: {
          driverName: prevDriver.name,
          driverEmail: prevDriver.email,
          autoNumber: prevDriver.auto_number,
          previousApprovalStatus: prevDriver.approval_status,
          newApprovalStatus: normStatus
        },
        clientIp: getClientIp(req)
      });

      return res.json({
        success: true,
        message: `Driver status successfully updated to ${normStatus}.`,
        data: resUpdate.rows[0]
      });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
      });
    }
  }

  /**
   * Get all registered customers
   */
  public static async getCustomers(req: Request, res: Response) {
    try {
      const customers = await query(
        `SELECT u.id, u.name, u.email, u.mobile, u.created_at,
                COALESCE(u.status, 'ACTIVE') as status,
                u.deletion_requested_at,
                COUNT(b.id) as ride_count,
                COALESCE(SUM(CASE WHEN b.status = 'Ride Completed' THEN b.estimated_fare ELSE 0 END), 0) as total_spent
         FROM users u
         LEFT JOIN bookings b ON u.id = b.customer_id
         WHERE u.role = 'customer'
         GROUP BY u.id, u.name, u.email, u.mobile, u.created_at, u.status, u.deletion_requested_at
         ORDER BY u.created_at DESC`
      );
      return res.json({ success: true, data: customers.rows });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
      });
    }
  }

  public static async getDeletionRequests(req: Request, res: Response) {
    try {
      const requests = await query(
        `SELECT r.id, r.user_id, r.user_role, r.user_email, r.user_mobile,
                r.reason, r.status, r.requested_at, r.processed_at, r.admin_notes,
                u.name as user_name,
                COALESCE(u.status, 'ACTIVE') as user_account_status
         FROM account_deletion_requests r
         JOIN users u ON u.id = r.user_id
         ORDER BY r.requested_at DESC`
      );
      return res.json({ success: true, data: requests.rows });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
      });
    }
  }

  public static async processDeletionRequest(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { action, adminNotes } = req.body; // action: 'APPROVE' | 'REJECT'

      const requestId = parseInt(id, 10);
      if (isNaN(requestId) || requestId <= 0) {
        return res.status(400).json({
          success: false,
          error: 'Invalid deletion request ID.'
        });
      }

      if (!action || !['APPROVE', 'REJECT'].includes(action)) {
        return res.status(400).json({
          success: false,
          error: 'Action is required and must be either APPROVE or REJECT.'
        });
      }

      let txResult: any;
      try {
        txResult = await AuthService.adminDeactivationMutex.runExclusive(async () => {
          return await withTransaction(async (tx) => {
            // 1. Fetch deletion request with row-level lock
            const reqRes = await tx.query(
              `SELECT id, user_id, user_role, status
               FROM account_deletion_requests
               WHERE id = $1
               FOR UPDATE`,
              [requestId]
            );

            if (reqRes.rows.length === 0) {
              return {
                status: 404,
                error: 'Account deletion request not found.'
              };
            }

            const delReq = reqRes.rows[0];

            if (delReq.status !== 'PENDING') {
              return {
                status: 400,
                error: `Account deletion request has already been ${delReq.status.toLowerCase()}.`
              };
            }

            if (action === 'REJECT') {
              await tx.query(
                `UPDATE account_deletion_requests
                 SET status = 'REJECTED', processed_at = CURRENT_TIMESTAMP, admin_notes = $1
                 WHERE id = $2`,
                [adminNotes || null, requestId]
              );

              // Clear user's deletion_requested_at flag so user/driver can resume active operations
              await tx.query(
                `UPDATE users
                 SET deletion_requested_at = NULL
                 WHERE id = $1`,
                [delReq.user_id]
              );

              // Log audit action inside transaction
              await AuditService.logAction(
                {
                  adminId: req.user?.id,
                  adminEmail: req.user?.email || 'admin@clik2go.in',
                  action: 'REJECT_ACCOUNT_DELETION',
                  targetType: 'account_deletion_request',
                  targetId: requestId,
                  details: {
                    userId: delReq.user_id,
                    userRole: delReq.user_role,
                    adminNotes: adminNotes || null
                  },
                  clientIp: getClientIp(req)
                },
                tx
              );

              return {
                status: 200,
                success: true,
                message: 'Account deletion request rejected.'
              };
            }

            // action === 'APPROVE'
            // 2. Fetch target user record with row-level lock
            const userRes = await tx.query(
              `SELECT id, role, COALESCE(status, 'ACTIVE') as status
               FROM users
               WHERE id = $1
               FOR UPDATE`,
              [delReq.user_id]
            );

            if (userRes.rows.length === 0) {
              return {
                status: 404,
                error: 'Target user account not found.'
              };
            }

            const targetUser = userRes.rows[0];
            const isTargetAdmin =
              (targetUser.role && targetUser.role.toLowerCase() === 'admin') ||
              (delReq.user_role && delReq.user_role.toLowerCase() === 'admin');

            // 3. Last Active Admin Protection
            if (isTargetAdmin) {
              await AuthService.assertNotLastActiveAdmin(targetUser.id, tx);
            }

            // 4. Deactivate user account so they can no longer log in or access protected features
            await tx.query(
              `UPDATE users
               SET status = 'DEACTIVATED', updated_at = CURRENT_TIMESTAMP
               WHERE id = $1`,
              [delReq.user_id]
            );

            // 5. Update deletion request status to PROCESSED
            await tx.query(
              `UPDATE account_deletion_requests
               SET status = 'PROCESSED', processed_at = CURRENT_TIMESTAMP, admin_notes = $1
               WHERE id = $2`,
              [adminNotes || null, requestId]
            );

            // 6. If driver, take offline and suspend approval
            if (
              (targetUser.role && targetUser.role.toLowerCase() === 'driver') ||
              (delReq.user_role && delReq.user_role.toLowerCase() === 'driver')
            ) {
              await tx.query(
                `UPDATE drivers
                 SET availability_status = 'offline', approval_status = 'SUSPENDED', updated_at = CURRENT_TIMESTAMP
                 WHERE user_id = $1`,
                [delReq.user_id]
              );
            }

            // Log audit action inside transaction
            await AuditService.logAction(
              {
                adminId: req.user?.id,
                adminEmail: req.user?.email || 'admin@clik2go.in',
                action: 'APPROVE_ACCOUNT_DELETION',
                targetType: 'user',
                targetId: delReq.user_id,
                details: {
                  requestId,
                  userRole: delReq.user_role,
                  userEmail: delReq.user_email,
                  adminNotes: adminNotes || null
                },
                clientIp: getClientIp(req)
              },
              tx
            );

            return {
              status: 200,
              success: true,
              message: 'Account deletion request approved. The user account has been deactivated.'
            };
          });
        });
      } catch (txErr: any) {
        if (txErr && txErr.code === 'LAST_ACTIVE_ADMIN') {
          return res.status(400).json({
            success: false,
            error: txErr.message
          });
        }
        throw txErr;
      }

      if (txResult && txResult.error) {
        return res.status(txResult.status || 400).json({
          success: false,
          error: txResult.error
        });
      }

      return res.status(txResult?.status || 200).json({
        success: true,
        message: txResult?.message
      });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
      });
    }
  }

  /**
   * Deactivate an active customer or driver account (preserves all records & history).
   * Strictly restricted to admin role via route middleware and refuses admin/deleted/non-active accounts.
   */
  public static async deactivateUser(req: Request, res: Response) {
    try {
      const userId = parseInt(String(req.params.id), 10);
      if (isNaN(userId) || userId <= 0) {
        return res.status(400).json({
          success: false,
          error: 'Invalid user ID.'
        });
      }

      const txResult = await withTransaction(async (tx) => {
        const userRes = await tx.query(
          `SELECT id, name, email, mobile, role, COALESCE(status, 'ACTIVE') as status
           FROM users
           WHERE id = $1
           FOR UPDATE`,
          [userId]
        );

        if (userRes.rows.length === 0) {
          return { status: 404, error: 'User account not found.' };
        }

        const targetUser = userRes.rows[0];
        const normRole = String(targetUser.role || '').toLowerCase();
        const currentStatus = String(targetUser.status || 'ACTIVE').toUpperCase();

        if (!['customer', 'driver'].includes(normRole)) {
          return {
            status: 400,
            error: 'Only customer and driver accounts can be deactivated from this action.'
          };
        }

        if (currentStatus === 'DELETED') {
          return {
            status: 400,
            error: 'Deleted accounts cannot be modified.'
          };
        }

        if (currentStatus !== 'ACTIVE') {
          return {
            status: 400,
            error: `Account is already ${currentStatus.toLowerCase()}.`
          };
        }

        await tx.query(
          `UPDATE users
           SET status = 'DEACTIVATED', updated_at = CURRENT_TIMESTAMP
           WHERE id = $1`,
          [userId]
        );

        // Take driver offline without altering approval_status
        let driverApprovalStatus: string | null = null;
        if (normRole === 'driver') {
          const driverRes = await tx.query(
            `UPDATE drivers
             SET availability_status = 'offline', updated_at = CURRENT_TIMESTAMP
             WHERE user_id = $1
             RETURNING approval_status`,
            [userId]
          );
          if (driverRes.rows.length > 0) {
            driverApprovalStatus = driverRes.rows[0].approval_status;
          }
        }

        await AuditService.logAction(
          {
            adminId: req.user?.id,
            adminEmail: req.user?.email || 'admin@clik2go.in',
            action: 'DEACTIVATE_USER_ACCOUNT',
            targetType: 'user',
            targetId: userId,
            details: {
              userName: targetUser.name,
              userEmail: targetUser.email,
              userRole: normRole,
              previousStatus: currentStatus,
              newStatus: 'DEACTIVATED',
              driverApprovalStatus
            },
            clientIp: getClientIp(req)
          },
          tx
        );

        return {
          status: 200,
          success: true,
          message: `${normRole === 'driver' ? 'Driver' : 'Customer'} account deactivated successfully. All records and history have been preserved.`,
          data: {
            id: targetUser.id,
            name: targetUser.name,
            email: targetUser.email,
            mobile: targetUser.mobile,
            role: normRole,
            status: 'DEACTIVATED',
            driverApprovalStatus
          }
        };
      });

      if (txResult && txResult.error) {
        return res.status(txResult.status || 400).json({
          success: false,
          error: txResult.error
        });
      }

      return res.status(200).json({
        success: true,
        message: txResult.message,
        data: txResult.data
      });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
      });
    }
  }

  /**
   * Reactivate a deactivated customer or driver account (restores the existing account).
   * Strictly restricted to admin role via route middleware.
   * Refuses deleted accounts, admin accounts, and non-deactivated statuses.
   * Leaves driver approval_status unchanged and keeps driver availability offline until login.
   */
  public static async reactivateUser(req: Request, res: Response) {
    try {
      const userId = parseInt(String(req.params.id), 10);
      if (isNaN(userId) || userId <= 0) {
        return res.status(400).json({
          success: false,
          error: 'Invalid user ID.'
        });
      }

      const txResult = await withTransaction(async (tx) => {
        const userRes = await tx.query(
          `SELECT id, name, email, mobile, role, COALESCE(status, 'ACTIVE') as status
           FROM users
           WHERE id = $1
           FOR UPDATE`,
          [userId]
        );

        if (userRes.rows.length === 0) {
          return { status: 404, error: 'User account not found.' };
        }

        const targetUser = userRes.rows[0];
        const normRole = String(targetUser.role || '').toLowerCase();
        const currentStatus = String(targetUser.status || 'ACTIVE').toUpperCase();

        if (!['customer', 'driver'].includes(normRole)) {
          return {
            status: 400,
            error: 'Only customer and driver accounts can be reactivated from this action.'
          };
        }

        if (currentStatus === 'DELETED') {
          return {
            status: 400,
            error: 'Deleted accounts cannot be reactivated.'
          };
        }

        if (currentStatus !== 'DEACTIVATED') {
          return {
            status: 400,
            error: `Only deactivated accounts can be reactivated. Current status is ${currentStatus}.`
          };
        }

        await tx.query(
          `UPDATE users
           SET status = 'ACTIVE',
               deletion_requested_at = NULL,
               updated_at = CURRENT_TIMESTAMP
           WHERE id = $1`,
          [userId]
        );

        let driverApprovalStatus: string | null = null;
        if (normRole === 'driver') {
          const driverRes = await tx.query(
            `SELECT approval_status FROM drivers WHERE user_id = $1 LIMIT 1`,
            [userId]
          );
          if (driverRes.rows.length > 0) {
            driverApprovalStatus = String(driverRes.rows[0].approval_status || '').toUpperCase();
          }
        }

        await AuditService.logAction(
          {
            adminId: req.user?.id,
            adminEmail: req.user?.email || 'admin@clik2go.in',
            action: 'REACTIVATE_USER_ACCOUNT',
            targetType: 'user',
            targetId: userId,
            details: {
              userName: targetUser.name,
              userEmail: targetUser.email,
              userRole: normRole,
              previousStatus: currentStatus,
              newStatus: 'ACTIVE',
              driverApprovalStatus
            },
            clientIp: getClientIp(req)
          },
          tx
        );

        const roleLabel = normRole === 'driver' ? 'Driver' : 'Customer';
        const approvalNote =
          normRole === 'driver' &&
          driverApprovalStatus &&
          !['APPROVED', 'ACTIVE'].includes(driverApprovalStatus)
            ? ` Note: Driver approval status remains ${driverApprovalStatus}.`
            : '';

        return {
          status: 200,
          success: true,
          message: `${roleLabel} account reactivated successfully. They can now log in again.${approvalNote}`,
          data: {
            id: targetUser.id,
            name: targetUser.name,
            email: targetUser.email,
            mobile: targetUser.mobile,
            role: normRole,
            status: 'ACTIVE',
            driverApprovalStatus
          }
        };
      });

      if (txResult && txResult.error) {
        return res.status(txResult.status || 400).json({
          success: false,
          error: txResult.error
        });
      }

      return res.status(200).json({
        success: true,
        message: txResult.message,
        data: txResult.data
      });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
      });
    }
  }

  /**
   * Get fixed route fare rates
   */
  public static async getFareConfig(req: Request, res: Response) {
    try {
      const routes = await RouteService.getAllFareRoutes();
      return res.json({ success: true, data: routes });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
      });
    }
  }

  /**
   * Update fixed route fare
   */
  public static async updateFareConfig(req: Request, res: Response) {
    try {
      const { id, fare } = req.body;
      if (!id || fare === undefined) {
        return res.status(400).json({ success: false, error: 'Route ID and fare are required.' });
      }
      const updated = await RouteService.updateRouteFare(Number(id), Number(fare));

      // Audit log successful fare modification
      await AuditService.logAction({
        adminId: req.user?.id,
        adminEmail: req.user?.email || 'admin@clik2go.in',
        action: 'UPDATE_FARE_CONFIG',
        targetType: 'fare_route',
        targetId: id,
        details: {
          routeId: Number(id),
          newFare: Number(fare),
          fromLocation: updated?.from_location,
          toLocation: updated?.to_location
        },
        clientIp: getClientIp(req)
      });

      return res.json({
        success: true,
        message: 'Route fare updated successfully.',
        data: updated
      });
    } catch (err: any) {
      return res.status(400).json({ success: false, error: err.message });
    }
  }

  /**
   * Toggle route active status
   */
  public static async toggleRoute(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updated = await RouteService.toggleRouteActive(Number(id));

      // Audit log successful route toggle
      await AuditService.logAction({
        adminId: req.user?.id,
        adminEmail: req.user?.email || 'admin@clik2go.in',
        action: 'TOGGLE_ROUTE',
        targetType: 'fare_route',
        targetId: id,
        details: {
          routeId: Number(id),
          isActive: updated.is_active,
          fromLocation: updated.from_location,
          toLocation: updated.to_location
        },
        clientIp: getClientIp(req)
      });

      return res.json({
        success: true,
        message: `Route status updated to ${updated.is_active ? 'Active' : 'Inactive'}`,
        data: updated
      });
    } catch (err: any) {
      return res.status(400).json({ success: false, error: err.message });
    }
  }

  /**
   * Add a new fixed route
   */
  public static async addRoute(req: Request, res: Response) {
    try {
      const { fromLocation, toLocation, fare } = req.body;
      const newRoute = await RouteService.addRoute(fromLocation, toLocation, Number(fare));

      // Audit log successful route addition
      await AuditService.logAction({
        adminId: req.user?.id,
        adminEmail: req.user?.email || 'admin@clik2go.in',
        action: 'ADD_ROUTE',
        targetType: 'fare_route',
        targetId: newRoute.id,
        details: {
          routeId: newRoute.id,
          fromLocation,
          toLocation,
          fare: Number(fare)
        },
        clientIp: getClientIp(req)
      });

      return res.status(201).json({
        success: true,
        message: 'New fixed route added successfully.',
        data: newRoute
      });
    } catch (err: any) {
      return res.status(400).json({ success: false, error: err.message });
    }
  }

  /**
   * Get owner commission setting
   */
  public static async getCommission(req: Request, res: Response) {
    try {
      const commission = await PaymentService.getCommissionPerTrip();
      return res.json({ success: true, data: { commissionPerTrip: commission } });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
      });
    }
  }

  /**
   * Update owner commission setting
   */
  public static async updateCommission(req: Request, res: Response) {
    try {
      const { commission } = req.body;
      if (commission === undefined || isNaN(Number(commission))) {
        return res.status(400).json({ success: false, error: 'Valid commission amount is required.' });
      }
      const updated = await PaymentService.updateCommissionPerTrip(Number(commission));

      // Audit log successful commission update
      await AuditService.logAction({
        adminId: req.user?.id,
        adminEmail: req.user?.email || 'admin@clik2go.in',
        action: 'UPDATE_COMMISSION',
        targetType: 'platform_config',
        targetId: 'commission_per_trip',
        details: {
          newCommissionPerTrip: updated
        },
        clientIp: getClientIp(req)
      });

      return res.json({
        success: true,
        message: `Platform commission updated to ₹${updated} per trip.`,
        data: { commissionPerTrip: updated }
      });
    } catch (err: any) {
      return res.status(400).json({ success: false, error: err.message });
    }
  }

  /**
   * Get automatic fare calculation settings
   */
  public static async getAutoFareSettings(req: Request, res: Response) {
    try {
      const settings = await PlatformSettingsService.getAutoFareSettings();
      return res.json({ success: true, data: settings });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
      });
    }
  }

  /**
   * Update automatic fare calculation settings
   */
  public static async updateAutoFareSettings(req: Request, res: Response) {
    try {
      const updates = req.body || {};
      const updated = await PlatformSettingsService.updateAutoFareSettings(updates);

      // Audit log successful settings update
      await AuditService.logAction({
        adminId: req.user?.id,
        adminEmail: req.user?.email || 'admin@clik2go.in',
        action: 'UPDATE_AUTO_FARE_SETTINGS',
        targetType: 'platform_config',
        targetId: 'auto_fare_settings',
        details: {
          updatedSettings: updated
        },
        clientIp: getClientIp(req)
      });

      return res.json({
        success: true,
        message: 'Automatic fare settings updated successfully.',
        data: updated
      });
    } catch (err: any) {
      return res.status(400).json({ success: false, error: err.message });
    }
  }

  /**
   * Platform financials & marketplace summary
   */
  public static async getFinancials(req: Request, res: Response) {
    try {
      const financials = await PaymentService.getPlatformFinancials();
      return res.json({ success: true, data: financials });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
      });
    }
  }
  /**
 * View customer ratings in owner portal
 */
public static async getDriverRatings(req: Request, res: Response) {
  try {
    const ratings = await PaymentService.getAllDriverRatings();
    return res.json({ success: true, data: ratings });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
    });
  }
}

  /**
   * View pending driver settlements & history
   */
  public static async getSettlements(req: Request, res: Response) {
    try {
      const pendingRes = await query(
        `SELECT d.id as driver_id, u.name as driver_name, u.mobile, d.auto_number,
                d.payout_upi, d.payout_bank_account, d.payout_ifsc,
                COUNT(p.id) as pending_trips_count,
                COALESCE(SUM(p.driver_amount), 0) as pending_amount
         FROM drivers d
         JOIN users u ON d.user_id = u.id
         JOIN payments p ON d.id = p.driver_id
         WHERE p.payment_status = 'COMPLETED' AND p.settlement_status = 'PENDING'
         GROUP BY d.id, u.name, u.mobile, d.auto_number, d.payout_upi, d.payout_bank_account, d.payout_ifsc
         ORDER BY pending_amount DESC`
      );

      const settledHistoryRes = await query(
        `SELECT p.*, u.name as driver_name, d.auto_number, b.booking_reference
         FROM payments p
         JOIN drivers d ON p.driver_id = d.id
         JOIN users u ON d.user_id = u.id
         JOIN bookings b ON p.booking_id = b.id
         WHERE p.settlement_status = 'SETTLED'
         ORDER BY p.settled_at DESC
         LIMIT 50`
      );

      return res.json({
        success: true,
        data: {
          pendingDrivers: pendingRes.rows,
          settledHistory: settledHistoryRes.rows
        }
      });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
      });
    }
  }

  /**
   * Settle pending payouts for a driver or all drivers
   */
  public static async settlePayouts(req: Request, res: Response) {
    try {
      const { driverId, paymentId } = req.body;
      const result = await PaymentService.settleDriverPayouts(
        driverId ? Number(driverId) : undefined,
        paymentId ? Number(paymentId) : undefined
      );

      // Audit log successful driver settlement
      await AuditService.logAction({
        adminId: req.user?.id,
        adminEmail: req.user?.email || 'admin@clik2go.in',
        action: 'SETTLE_PAYOUTS',
        targetType: 'settlement',
        targetId: driverId ? String(driverId) : 'ALL',
        details: {
          driverId: driverId ? Number(driverId) : null,
          paymentId: paymentId ? Number(paymentId) : null,
          settledCount: result.settledCount,
          settledAmount: result.settledAmount
        },
        clientIp: getClientIp(req)
      });

      return res.json({
        success: true,
        message: `Successfully marked ${result.settledCount} payment(s) as SETTLED (Total: ₹${result.settledAmount}).`,
        data: result
      });
    } catch (err: any) {
      return res.status(400).json({ success: false, error: err.message });
    }
  }

  /**
   * Read-only administrative activity audit logs with pagination and filters
   */
  public static async getAuditLogs(req: Request, res: Response) {
    try {
      const { page, limit, action, admin, targetId, targetType, startDate, endDate } = req.query;

      const pageNum = page ? parseInt(String(page), 10) : 1;
      const limitNum = limit ? parseInt(String(limit), 10) : 20;

      if (isNaN(pageNum) || pageNum <= 0) {
        return res.status(400).json({ success: false, error: 'Invalid page parameter. Must be a positive integer.' });
      }

      if (isNaN(limitNum) || limitNum <= 0 || limitNum > 100) {
        return res.status(400).json({ success: false, error: 'Invalid limit parameter. Must be between 1 and 100.' });
      }

      if (startDate && isNaN(Date.parse(String(startDate)))) {
        return res.status(400).json({ success: false, error: 'Invalid startDate parameter. Must be a valid date format.' });
      }

      if (endDate && isNaN(Date.parse(String(endDate)))) {
        return res.status(400).json({ success: false, error: 'Invalid endDate parameter. Must be a valid date format.' });
      }

      const result = await AuditService.getLogs({
        page: pageNum,
        limit: limitNum,
        action: action ? String(action) : undefined,
        admin: admin ? String(admin) : undefined,
        targetId: targetId ? String(targetId) : undefined,
        targetType: targetType ? String(targetType) : undefined,
        startDate: startDate ? String(startDate) : undefined,
        endDate: endDate ? String(endDate) : undefined
      });

      return res.json({
        success: true,
        data: result.logs,
        pagination: result.pagination
      });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
      });
    }
  }
}
