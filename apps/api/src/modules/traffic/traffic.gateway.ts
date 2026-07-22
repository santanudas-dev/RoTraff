import { Injectable } from "@nestjs/common";
import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  MessageBody,
  ConnectedSocket,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { BoundingBox, TrafficSegmentReading } from "../../providers/traffic/traffic-provider.interface";

interface SubscribeBboxPayload extends BoundingBox {}

interface SubscribeRoutePayload {
  routeId: string;
}

function bboxRoomName(bounds: BoundingBox): string {
  const precision = 2;
  return [
    bounds.minLat.toFixed(precision),
    bounds.minLng.toFixed(precision),
    bounds.maxLat.toFixed(precision),
    bounds.maxLng.toFixed(precision),
  ].join(":");
}

@Injectable()
@WebSocketGateway({ namespace: "/traffic", cors: { origin: true } })
export class TrafficGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  private readonly server!: Server;

  handleConnection(): void {}

  handleDisconnect(): void {}

  @SubscribeMessage("traffic:subscribe-bbox")
  handleSubscribeBbox(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: SubscribeBboxPayload,
  ): void {
    client.join(`bbox:${bboxRoomName(payload)}`);
  }

  @SubscribeMessage("traffic:subscribe-route")
  handleSubscribeRoute(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: SubscribeRoutePayload,
  ): void {
    client.join(`route:${payload.routeId}`);
  }

  broadcastSegmentUpdate(bounds: BoundingBox, segment: TrafficSegmentReading): void {
    this.server.to(`bbox:${bboxRoomName(bounds)}`).emit("traffic:segment-updated", segment);
  }

  broadcastIncidentNearRoute(routeId: string, incident: unknown): void {
    this.server.to(`route:${routeId}`).emit("traffic:incident-nearby", incident);
  }
}
