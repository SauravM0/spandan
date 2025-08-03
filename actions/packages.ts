'use server';

import { DiagnosticPackage } from '@/data/packages';
import { getPopularPackages as getPopularPackagesData } from '@/data/packages';

export async function getPopularPackages(): Promise<DiagnosticPackage[]> {
  return getPopularPackagesData();
}