import apiClient from './api';
import { saveAs } from 'file-saver';

export const downloadLicensePdf = (licenseId) => {
    return apiClient.get(`/vendor/license/${licenseId}/download`, {
        responseType: 'blob',
    }).then(response => {
        saveAs(response.data, `FoodTruckLicense-${licenseId}.pdf`);
    });
};