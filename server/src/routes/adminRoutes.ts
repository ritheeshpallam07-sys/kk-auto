import { Router } from 'express';
import { AdminController } from '../controllers/adminController';
import { authenticateToken, requireRole } from '../middleware/auth';

const router = Router();

// All admin routes strictly protected by admin role
router.use(authenticateToken, requireRole(['admin']));

// Metrics & Overview
router.get('/dashboard', AdminController.getDashboardStats);
router.get('/financials', AdminController.getFinancials);
router.get('/ratings', AdminController.getDriverRatings);

// Bookings
router.get('/bookings', AdminController.getAllBookings);
router.patch('/bookings/:id/status', AdminController.updateBookingStatus);

// Drivers Management & Approvals
router.get('/drivers', AdminController.getDrivers);
router.patch('/drivers/:id/approval', AdminController.updateDriverApproval);

// Customer directory
router.get('/customers', AdminController.getCustomers);
router.patch('/users/:id/deactivate', AdminController.deactivateUser);
router.patch('/users/:id/reactivate', AdminController.reactivateUser);
router.get('/deletion-requests', AdminController.getDeletionRequests);
router.patch('/deletion-requests/:id/process', AdminController.processDeletionRequest);

// Fixed Route & Fare Config
router.get('/fare-config', AdminController.getFareConfig);
router.patch('/fare-config', AdminController.updateFareConfig);
router.post('/routes', AdminController.addRoute);
router.patch('/routes/:id/toggle', AdminController.toggleRoute);

// Hybrid Automatic Fare Settings
router.get('/auto-fare-settings', AdminController.getAutoFareSettings);
router.patch('/auto-fare-settings', AdminController.updateAutoFareSettings);

// Platform Commission
router.get('/commission', AdminController.getCommission);
router.patch('/commission', AdminController.updateCommission);

// Settlements
router.get('/settlements', AdminController.getSettlements);
router.post('/settlements/settle', AdminController.settlePayouts);

// Activity Audit Logs (Read-only)
router.get('/audit-logs', AdminController.getAuditLogs);

export default router;
