export interface IPlatformVersion {
  downloadURL: string;
  iosGameVersion: number;
  androidGameVersion: number;
  iosDownloadCount: number;
  androidDownloadCount: number;
}

export enum gameVendors {
  sweepstake = 'sweepstake',
  casinoWorld = 'casinoWorld',
  super7 = 'super7',
}
