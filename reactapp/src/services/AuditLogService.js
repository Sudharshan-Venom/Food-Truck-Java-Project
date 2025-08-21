import axios from "axios";
const API_URL = "http://localhost:8080/api/auditlogs";
class AuditLogService {
  getAllLogs() {
    return axios.get(API_URL);
  }
  getLogsByUserId(userId) {
    return axios.get(`${API_URL}/user/${userId}`);
  }
  getLogsByModule(module) {
    return axios.get(`${API_URL}/module/${module}`);
  }
  getLogsByAction(action) {
    return axios.get(`${API_URL}/action/${action}`);
  }
  getLogsByTimeRange(start, end) {
    return axios.get(`${API_URL}/time-range`, {
      params: { start, end },
    });
  }
  createLog(log) {
    return axios.post(API_URL, log);
  }
}
const auditLogService = new AuditLogService();
export default auditLogService;