export const OFFICIAL_SHA256 =
  'A7062C0F8B9927F55FF22395ABCA0C2A7981AA21F2A6298D537C6985120C0394';

export const OFFICIAL_REPO_URL =
  'https://github.com/WinterPovea/nav-uleam-campus';

export const APP_VERSION = 'v1.0.0';

export const DEVELOPER_TEAM: readonly string[] = [
  'Winter Manuel Povea Bravo',
  'Daiton Bernardo Campuzano Espinal',
  'Jose Manuel Castillo Loor',
  'Eduardo Josue Lopez Lopez',
  'Anthony Joel Macias Macias',
  'Frank Anthony Montece Cagua',
  'Pierina Natalia Peñaherrera Reyes',
];

export interface AndroidInstallStep {
  readonly step: string;
  readonly title: string;
  readonly detail: string;
}

export const ANDROID_INSTALL_STEPS: readonly AndroidInstallStep[] = [
  {
    step: '01',
    title: 'Descargar archivo',
    detail: 'Descarga Uleam_Go_Map.apk desde el botón oficial v1.0.0.',
  },
  {
    step: '02',
    title: 'Permitir orígenes desconocidos',
    detail: 'Habilita la instalación de apps desconocidas en los ajustes de Android.',
  },
  {
    step: '03',
    title: 'Instalar y abrir sin internet',
    detail: 'Confirma la instalación y comienza a navegar el campus 100% offline.',
  },
];

export async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
