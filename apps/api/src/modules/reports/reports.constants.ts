import { ReportCategory } from "@smart-traffic/shared";

export const REPORT_EXPIRY_HOURS: Record<ReportCategory, number> = {
  ACCIDENT: 6,
  SIGNAL_FAILURE: 12,
  ILLEGAL_PARKING: 12,
  CONSTRUCTION: 72,
  WATERLOGGING: 24,
  FLOOD: 24,
  UNSAFE_ROAD: 168,
  POTHOLE: 168,
};

export const NEARBY_REPORT_RADIUS_METERS = 500;

export const TRUST_SCORE_PER_VERIFIED_REPORT = 10;
export const TRUST_SCORE_PER_UPVOTE_GIVEN = 1;
export const TRUSTED_REPORTER_THRESHOLD = 100;
export const REPORT_AUTO_VERIFY_UPVOTE_THRESHOLD = 5;
