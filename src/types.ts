/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CitizenProposal {
  id: string;
  name: string;
  email: string;
  rating: number;
  priority: 'Derechos Humanos' | 'Diálogo Comunitario' | 'Transparencia Gubernamental' | 'Reformas Legales' | '';
  proposal: string;
  createdAt: string;
  isCustom?: boolean; // True if created by current user
}

export interface SurveyFormState {
  name: string;
  email: string;
  rating: number;
  priority: 'Derechos Humanos' | 'Diálogo Comunitario' | 'Transparencia Gubernamental' | 'Reformas Legales' | '';
  proposal: string;
  agreedToPrivacy: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  legislature: string;
  theme: string;
  description: string;
  fullUrl: string;
  meta: string;
}
