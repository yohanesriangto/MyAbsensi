export interface CreateAttendancePayload {
  userId: number;

  latitude: number;

  longitude: number;

  locationAccuracy: number;

  photo: {
    base64: string;
    mimeType: string;
  };
}
