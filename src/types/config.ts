export interface GoogleCredentials {
  readonly clientId: string;
  readonly clientSecret: string;
  readonly refreshToken: string;
  readonly calendarId: string;
}

export type CalendarConfig =
  | { readonly driver: 'google'; readonly google: GoogleCredentials }
  | { readonly driver: 'memory' };

export type StoreConfig =
  | { readonly driver: 'redis'; readonly url: string; readonly token: string }
  | { readonly driver: 'memory' };

export interface AppConfig {
  readonly owner: { readonly name: string; readonly email: string };
  readonly calendar: CalendarConfig;
  readonly store: StoreConfig;
  readonly logLevel: string;
}
