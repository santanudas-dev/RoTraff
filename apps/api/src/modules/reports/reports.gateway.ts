import { Injectable } from "@nestjs/common";
import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketGateway,
  WebSocketServer,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { ReportCategory } from "@smart-traffic/shared";

interface NewReportBroadcastPayload {
  id: string;
  category: ReportCategory;
  location: { lat: number; lng: number };
}

@Injectable()
@WebSocketGateway({ namespace: "/reports", cors: { origin: true } })
export class ReportsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  private readonly server!: Server;

  handleConnection(client: Socket): void {
    client.join("reports:all");
  }

  handleDisconnect(client: Socket): void {
    client.leave("reports:all");
  }

  broadcastNewReport(payload: NewReportBroadcastPayload): void {
    this.server.to("reports:all").emit("reports:new-report", payload);
  }
}
