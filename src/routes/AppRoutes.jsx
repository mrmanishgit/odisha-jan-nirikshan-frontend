import RegisterPage from '../features/auth/pages/RegisterPage';
import RoleSelectionPage from '../features/auth/pages/RoleSelectionPage';
import ContactPage from '../features/home/pages/ContactPage';
import { Routes, Route } from 'react-router-dom';
import HomePage from '../features/home/pages/HomePage';
import LoginPage from '../features/auth/pages/LoginPage';
import ForgotPasswordPage from '../features/auth/pages/ForgotPasswordPage';
import ResetPasswordPage from '../features/auth/pages/ResetPasswordPage';
import AccessDeniedPage from '../features/auth/pages/AccessDeniedPage';
import AdminDashboardPage from '../features/dashboard/pages/AdminDashboardPage';
import StateDashboardPage from '../features/dashboard/pages/StateDashboardPage';
import DepartmentDashboardPage from '../features/dashboard/pages/DepartmentDashboardPage';
import DistrictDashboardPage from '../features/dashboard/pages/DistrictDashboardPage';
import BlockDashboardPage from '../features/dashboard/pages/BlockDashboardPage';
import ProjectDashboardPage from '../features/dashboard/pages/ProjectDashboardPage';
import UserListPage from '../features/users/pages/UserListPage';
import UserCreatePage from '../features/users/pages/UserCreatePage';
import UserEditPage from '../features/users/pages/UserEditPage';
import UserDetailsPage from '../features/users/pages/UserDetailsPage';
import RoleListPage from '../features/users/pages/RoleListPage';
import PermissionMatrixPage from '../features/users/pages/PermissionMatrixPage';
import DepartmentMasterPage from '../features/masters/pages/DepartmentMasterPage';
import DistrictMasterPage from '../features/masters/pages/DistrictMasterPage';
import BlockMasterPage from '../features/masters/pages/BlockMasterPage';
import PanchayatMasterPage from '../features/masters/pages/PanchayatMasterPage';
import VillageMasterPage from '../features/masters/pages/VillageMasterPage';
import SchemeMasterPage from '../features/masters/pages/SchemeMasterPage';
import CategoryMasterPage from '../features/masters/pages/CategoryMasterPage';
import ContractorMasterPage from '../features/masters/pages/ContractorMasterPage';
import ProjectListPage from '../features/projects/pages/ProjectListPage';
import ProjectCreatePage from '../features/projects/pages/ProjectCreatePage';
import ProjectEditPage from '../features/projects/pages/ProjectEditPage';
import ProjectDetailsPage from '../features/projects/pages/ProjectDetailsPage';
import ProjectReviewPage from '../features/projects/pages/ProjectReviewPage';
import ProjectAssignmentsPage from '../features/projects/pages/ProjectAssignmentsPage';
import ProjectMilestonesPage from '../features/projects/pages/ProjectMilestonesPage';
import ProjectTimelinePage from '../features/projects/pages/ProjectTimelinePage';
import ProjectMapPage from '../features/projects/pages/ProjectMapPage';
import ProjectAmendmentPage from '../features/projects/pages/ProjectAmendmentPage';
import ProgressListPage from '../features/progress/pages/ProgressListPage';
import ProgressSubmitPage from '../features/progress/pages/ProgressSubmitPage';
import ProgressReviewPage from '../features/progress/pages/ProgressReviewPage';
import CompletionSubmitPage from '../features/progress/pages/CompletionSubmitPage';
import CompletionReviewPage from '../features/progress/pages/CompletionReviewPage';
import InspectionListPage from '../features/inspections/pages/InspectionListPage';
import InspectionCreatePage from '../features/inspections/pages/InspectionCreatePage';
import InspectionDetailsPage from '../features/inspections/pages/InspectionDetailsPage';
import InspectionChecklistPage from '../features/inspections/pages/InspectionChecklistPage';
import InspectionMeasurementsPage from '../features/inspections/pages/InspectionMeasurementsPage';
import InspectionReviewPage from '../features/inspections/pages/InspectionReviewPage';
import ReinspectionPage from '../features/inspections/pages/ReinspectionPage';
import ObservationListPage from '../features/observations/pages/ObservationListPage';
import ObservationCreatePage from '../features/observations/pages/ObservationCreatePage';
import ObservationDetailsPage from '../features/observations/pages/ObservationDetailsPage';
import ObservationReviewPage from '../features/observations/pages/ObservationReviewPage';
import ObservationActionsPage from '../features/observations/pages/ObservationActionsPage';
import ObservationTrackingPage from '../features/observations/pages/ObservationTrackingPage';
import CitizenHomePage from '../features/citizen/pages/CitizenHomePage';
import PublicProjectSearchPage from '../features/citizen/pages/PublicProjectSearchPage';
import PublicProjectDetailsPage from '../features/citizen/pages/PublicProjectDetailsPage';
import CitizenObservationPage from '../features/citizen/pages/CitizenObservationPage';
import CitizenTrackingPage from '../features/citizen/pages/CitizenTrackingPage';
import ProjectReportPage from '../features/reports/pages/ProjectReportPage';
import DelayReportPage from '../features/reports/pages/DelayReportPage';
import InspectionReportPage from '../features/reports/pages/InspectionReportPage';
import ObservationReportPage from '../features/reports/pages/ObservationReportPage';
import ExportReportPage from '../features/reports/pages/ExportReportPage';
import NotificationListPage from '../features/notifications/pages/NotificationListPage';
import NotificationPreferencesPage from '../features/notifications/pages/NotificationPreferencesPage';
import AuditLogPage from '../features/audit/pages/AuditLogPage';
import AuditDetailsPage from '../features/audit/pages/AuditDetailsPage';
import UserProfilePage from '../features/profile/pages/UserProfilePage';
import ChangePasswordPage from '../features/profile/pages/ChangePasswordPage';
import SystemSettingsPage from '../features/settings/pages/SystemSettingsPage';
import WorkflowSettingsPage from '../features/settings/pages/WorkflowSettingsPage';
import LanguageSettingsPage from '../features/settings/pages/LanguageSettingsPage';
import EvidenceListPage from '../features/evidence/pages/EvidenceListPage';
import EvidenceUploadPage from '../features/evidence/pages/EvidenceUploadPage';
import EvidencePreviewPage from '../features/evidence/pages/EvidencePreviewPage';

export default function AppRoutes() {
  return <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/role-selection" element={<RoleSelectionPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
    <Route path="/auth/reset-password" element={<ResetPasswordPage />} />
    <Route path="/auth/access-denied" element={<AccessDeniedPage />} />
    <Route path="/dashboard/admin-dashboard" element={<AdminDashboardPage />} />
    <Route path="/dashboard/state-dashboard" element={<StateDashboardPage />} />
    <Route path="/dashboard/department-dashboard" element={<DepartmentDashboardPage />} />
    <Route path="/dashboard/district-dashboard" element={<DistrictDashboardPage />} />
    <Route path="/dashboard/block-dashboard" element={<BlockDashboardPage />} />
    <Route path="/dashboard/project-dashboard" element={<ProjectDashboardPage />} />
    <Route path="/users/user-list" element={<UserListPage />} />
    <Route path="/users/user-create" element={<UserCreatePage />} />
    <Route path="/users/user-edit" element={<UserEditPage />} />
    <Route path="/users/user-details" element={<UserDetailsPage />} />
    <Route path="/users/role-list" element={<RoleListPage />} />
    <Route path="/users/permission-matrix" element={<PermissionMatrixPage />} />
    <Route path="/masters/department-master" element={<DepartmentMasterPage />} />
    <Route path="/masters/district-master" element={<DistrictMasterPage />} />
    <Route path="/masters/block-master" element={<BlockMasterPage />} />
    <Route path="/masters/panchayat-master" element={<PanchayatMasterPage />} />
    <Route path="/masters/village-master" element={<VillageMasterPage />} />
    <Route path="/masters/scheme-master" element={<SchemeMasterPage />} />
    <Route path="/masters/category-master" element={<CategoryMasterPage />} />
    <Route path="/masters/contractor-master" element={<ContractorMasterPage />} />
    <Route path="/projects/project-list" element={<ProjectListPage />} />
    <Route path="/projects/project-create" element={<ProjectCreatePage />} />
    <Route path="/projects/project-edit" element={<ProjectEditPage />} />
    <Route path="/projects/project-details" element={<ProjectDetailsPage />} />
    <Route path="/projects/project-review" element={<ProjectReviewPage />} />
    <Route path="/projects/project-assignments" element={<ProjectAssignmentsPage />} />
    <Route path="/projects/project-milestones" element={<ProjectMilestonesPage />} />
    <Route path="/projects/project-timeline" element={<ProjectTimelinePage />} />
    <Route path="/projects/project-map" element={<ProjectMapPage />} />
    <Route path="/projects/project-amendment" element={<ProjectAmendmentPage />} />
    <Route path="/progress/progress-list" element={<ProgressListPage />} />
    <Route path="/progress/progress-submit" element={<ProgressSubmitPage />} />
    <Route path="/progress/progress-review" element={<ProgressReviewPage />} />
    <Route path="/progress/completion-submit" element={<CompletionSubmitPage />} />
    <Route path="/progress/completion-review" element={<CompletionReviewPage />} />
    <Route path="/inspections/inspection-list" element={<InspectionListPage />} />
    <Route path="/inspections/inspection-create" element={<InspectionCreatePage />} />
    <Route path="/inspections/inspection-details" element={<InspectionDetailsPage />} />
    <Route path="/inspections/inspection-checklist" element={<InspectionChecklistPage />} />
    <Route path="/inspections/inspection-measurements" element={<InspectionMeasurementsPage />} />
    <Route path="/inspections/inspection-review" element={<InspectionReviewPage />} />
    <Route path="/inspections/reinspection" element={<ReinspectionPage />} />
    <Route path="/observations/observation-list" element={<ObservationListPage />} />
    <Route path="/observations/observation-create" element={<ObservationCreatePage />} />
    <Route path="/observations/observation-details" element={<ObservationDetailsPage />} />
    <Route path="/observations/observation-review" element={<ObservationReviewPage />} />
    <Route path="/observations/observation-actions" element={<ObservationActionsPage />} />
    <Route path="/observations/observation-tracking" element={<ObservationTrackingPage />} />
    <Route path="/citizen/citizen-home" element={<CitizenHomePage />} />
    <Route path="/citizen/public-project-search" element={<PublicProjectSearchPage />} />
    <Route path="/citizen/public-project-details" element={<PublicProjectDetailsPage />} />
    <Route path="/citizen/citizen-observation" element={<CitizenObservationPage />} />
    <Route path="/citizen/citizen-tracking" element={<CitizenTrackingPage />} />
    <Route path="/reports/project-report" element={<ProjectReportPage />} />
    <Route path="/reports/delay-report" element={<DelayReportPage />} />
    <Route path="/reports/inspection-report" element={<InspectionReportPage />} />
    <Route path="/reports/observation-report" element={<ObservationReportPage />} />
    <Route path="/reports/export-report" element={<ExportReportPage />} />
    <Route path="/notifications/notification-list" element={<NotificationListPage />} />
    <Route path="/notifications/notification-preferences" element={<NotificationPreferencesPage />} />
    <Route path="/audit/audit-log" element={<AuditLogPage />} />
    <Route path="/audit/audit-details" element={<AuditDetailsPage />} />
    <Route path="/profile/user-profile" element={<UserProfilePage />} />
    <Route path="/profile/change-password" element={<ChangePasswordPage />} />
    <Route path="/settings/system-settings" element={<SystemSettingsPage />} />
    <Route path="/settings/workflow-settings" element={<WorkflowSettingsPage />} />
    <Route path="/settings/language-settings" element={<LanguageSettingsPage />} />
    <Route path="/evidence/evidence-list" element={<EvidenceListPage />} />
    <Route path="/evidence/evidence-upload" element={<EvidenceUploadPage />} />
    <Route path="/evidence/evidence-preview" element={<EvidencePreviewPage />} />
    <Route path="*" element={<main><h1>Page not found</h1><a href="/">Home</a></main>} />
  </Routes>;
}
