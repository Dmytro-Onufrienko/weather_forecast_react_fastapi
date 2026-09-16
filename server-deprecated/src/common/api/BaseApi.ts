import { HttpService } from "@nestjs/axios";
import { Injectable } from "@nestjs/common";
import { AxiosResponse } from "axios";
import { firstValueFrom } from "rxjs";

@Injectable()
export class BaseApi {
  constructor(
    private readonly httpService: HttpService,
  ) {}

  async get<T>(url: string, params: Record<string, string>): Promise<AxiosResponse<T, any>> {
    return await firstValueFrom(this.httpService.get<T>(url, { params }));
  }
}