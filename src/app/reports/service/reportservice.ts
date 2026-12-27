import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiEndpoints } from '../../core/api-endpoints';
import { Report1Response } from '../dispatchsummary/entity/report1response';
import { Report2Response } from '../revenuebypaymethods/entity/report2response';
import { Report3Response } from '../maintenancetrends/entity/report3response';
import { Report4Response } from '../fleetperformance/entity/report4response';
import { Report5Response } from '../incidentsummary/entity/report5response';

@Injectable({
  providedIn: 'root' // Makes the service available project-wide
})
export class ReportService {

  constructor(private http: HttpClient) {}

  getReport1Metrics(): Observable<Report1Response> {
    return this.http.get<Report1Response>(ApiEndpoints.ANALYTICS_DISPATCH_SUMMARY);
  }

  getReport2Metrics(): Observable<Report2Response> {
    return this.http.get<any>(ApiEndpoints.ANALYTICS_DEPOT_REVENUE).pipe(
      map(response => response.data || response)
    );
  }

  getReport3Metrics(): Observable<Report3Response> {
    return this.http.get<any>(ApiEndpoints.ANALYTICS_MAINTENANCE_TRENDS).pipe(
      map(response => response.data || response)
    );
  }

  getReport4Metrics(startDate: Date, endDate: Date): Observable<Report4Response> {
    const formatDate = (d: Date) => d.toISOString().split('T')[0];
    return this.http.get<any>(ApiEndpoints.ANALYTICS_FLEET_PERFORMANCE, {
      params: {
        startDate: formatDate(startDate),
        endDate: formatDate(endDate)
      }
    }).pipe(map(res => res.data || res));
  }

  getReport5Metrics(): Observable<Report5Response> {
    return this.http.get<any>(ApiEndpoints.ANALYTICS_INCIDENT_DISTRIBUTION).pipe(
      map(res => res.data || res)
    );
  }
}
