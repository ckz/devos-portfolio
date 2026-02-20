export type AppId = 'about' | 'projects' | 'terminal' | 'skills' | 'finder' | 'contact' | 'music';

export interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}
