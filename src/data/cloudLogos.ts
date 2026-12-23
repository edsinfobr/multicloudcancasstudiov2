// SVG Logos and metadata for the 4 major cloud providers: AWS, Azure, GCP, and OCI
import { CloudProvider } from '../types';

export interface CloudProviderMeta {
  id: CloudProvider;
  name: string;
  brandColor: string;
  badgeBg: string;
  textColor: string;
  description: string;
  svg: string;
}

export const CLOUD_PROVIDERS_LIST: CloudProviderMeta[] = [
  {
    id: 'aws',
    name: 'AWS',
    brandColor: '#FF9900',
    badgeBg: 'rgba(255, 153, 0, 0.15)',
    textColor: '#FF9900',
    description: 'Amazon Web Services',
    svg: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="7" fill="#232F3E"/>
      <g transform="translate(3.75, 8.35) scale(0.096)">
        <path fill="#FFFFFF" d="M72.392 55.438c0 3.137.34 5.68.933 7.545a45.4 45.4 0 0 0 2.712 6.103c.424.678.593 1.356.593 1.95c0 .847-.508 1.695-1.61 2.543l-5.34 3.56c-.763.509-1.526.763-2.205.763c-.847 0-1.695-.424-2.543-1.187a26 26 0 0 1-3.051-3.984c-.848-1.44-1.696-3.052-2.628-5.001q-9.919 11.697-24.922 11.698c-7.12 0-12.8-2.035-16.954-6.103c-4.153-4.07-6.272-9.495-6.272-16.276c0-7.205 2.543-13.054 7.714-17.462c5.17-4.408 12.037-6.612 20.768-6.612c2.882 0 5.849.254 8.985.678c3.137.424 6.358 1.102 9.749 1.865V29.33c0-6.443-1.357-10.935-3.985-13.563c-2.712-2.628-7.29-3.9-13.817-3.9c-2.967 0-6.018.34-9.155 1.103s-6.188 1.695-9.155 2.882c-1.356.593-2.373.932-2.967 1.102s-1.017.254-1.356.254c-1.187 0-1.78-.848-1.78-2.628v-4.154c0-1.356.17-2.373.593-2.966c.424-.594 1.187-1.187 2.374-1.78q4.45-2.29 10.68-3.815C33.908.763 38.316.255 42.978.255c10.088 0 17.463 2.288 22.21 6.866c4.662 4.577 7.036 11.528 7.036 20.853v27.464zM37.976 68.323c2.798 0 5.68-.508 8.731-1.526c3.052-1.017 5.765-2.882 8.053-5.425c1.357-1.61 2.374-3.39 2.882-5.425c.509-2.034.848-4.493.848-7.375v-3.56a71 71 0 0 0-7.799-1.441a64 64 0 0 0-7.968-.509c-5.68 0-9.833 1.102-12.63 3.391s-4.154 5.51-4.154 9.748c0 3.984 1.017 6.951 3.136 8.986c2.035 2.119 5.002 3.136 8.901 3.136m68.069 9.155c-1.526 0-2.543-.254-3.221-.848c-.678-.508-1.272-1.695-1.78-3.305L81.124 7.799c-.51-1.696-.764-2.798-.764-3.391c0-1.356.678-2.12 2.035-2.12h8.307c1.61 0 2.713.255 3.306.848c.678.509 1.187 1.696 1.695 3.306l14.241 56.117l13.224-56.117c.424-1.695.933-2.797 1.61-3.306c.679-.508 1.866-.847 3.392-.847h6.781c1.61 0 2.713.254 3.39.847c.679.509 1.272 1.696 1.611 3.306l13.394 56.795L168.01 6.442c.508-1.695 1.102-2.797 1.695-3.306c.678-.508 1.78-.847 3.306-.847h7.883c1.357 0 2.12.678 2.12 2.119c0 .424-.085.848-.17 1.356s-.254 1.187-.593 2.12l-20.43 65.525q-.762 2.544-1.78 3.306c-.678.509-1.78.848-3.22.848h-7.29c-1.611 0-2.713-.254-3.392-.848c-.678-.593-1.271-1.695-1.61-3.39l-13.14-54.676l-13.054 54.59c-.423 1.696-.932 2.798-1.61 3.391c-.678.594-1.865.848-3.39.848zm108.927 2.289c-4.408 0-8.816-.509-13.054-1.526c-4.239-1.017-7.544-2.12-9.748-3.39c-1.357-.764-2.29-1.611-2.628-2.374a6 6 0 0 1-.509-2.374V65.78c0-1.78.678-2.628 1.95-2.628a4.8 4.8 0 0 1 1.526.255c.508.17 1.271.508 2.119.847a46 46 0 0 0 9.324 2.967a51 51 0 0 0 10.088 1.017c5.34 0 9.494-.932 12.376-2.797s4.408-4.577 4.408-8.053c0-2.373-.763-4.323-2.289-5.934s-4.408-3.051-8.561-4.408l-12.292-3.814c-6.188-1.95-10.765-4.832-13.563-8.647c-2.797-3.73-4.238-7.883-4.238-12.291q0-5.34 2.289-9.41c1.525-2.712 3.56-5.085 6.103-6.95c2.543-1.95 5.425-3.391 8.816-4.408c3.39-1.017 6.95-1.441 10.68-1.441c1.865 0 3.815.085 5.68.339c1.95.254 3.73.593 5.51.932c1.695.424 3.306.848 4.832 1.357q2.288.762 3.56 1.525c1.187.679 2.034 1.357 2.543 2.12q.763 1.017.763 2.797v3.984c0 1.78-.678 2.713-1.95 2.713c-.678 0-1.78-.34-3.22-1.018q-7.25-3.306-16.276-3.306c-4.832 0-8.647.763-11.275 2.374c-2.627 1.61-3.984 4.069-3.984 7.544c0 2.374.848 4.408 2.543 6.019s4.832 3.221 9.325 4.662l12.037 3.815c6.103 1.95 10.511 4.662 13.139 8.137s3.9 7.46 3.9 11.868c0 3.645-.764 6.951-2.205 9.833c-1.525 2.882-3.56 5.425-6.188 7.46c-2.628 2.119-5.764 3.645-9.409 4.747c-3.815 1.187-7.799 1.78-12.122 1.78"/>
        <path fill="#FF9900" d="M230.993 120.964c-27.888 20.599-68.408 31.534-103.247 31.534c-48.827 0-92.821-18.056-126.05-48.064c-2.628-2.373-.255-5.594 2.881-3.73c35.942 20.854 80.276 33.484 126.136 33.484c30.94 0 64.932-6.442 96.212-19.666c4.662-2.12 8.646 3.052 4.068 6.442m11.614-13.224c-3.56-4.577-23.566-2.204-32.636-1.102c-2.713.34-3.137-2.034-.678-3.814c15.936-11.19 42.13-7.968 45.181-4.239c3.052 3.815-.848 30.008-15.767 42.554c-2.288 1.95-4.492.933-3.475-1.61c3.39-8.393 10.935-27.296 7.375-31.789"/>
      </g>
    </svg>`
  },
  {
    id: 'azure',
    name: 'Azure',
    brandColor: '#0078D4',
    badgeBg: 'rgba(0, 120, 212, 0.15)',
    textColor: '#0078D4',
    description: 'Microsoft Azure',
    svg: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="azure-fluent-dark" x1="58.972%" x2="37.191%" y1="7.411%" y2="103.762%">
          <stop offset="0%" stop-color="#114a8b"/>
          <stop offset="100%" stop-color="#0669bc"/>
        </linearGradient>
        <linearGradient id="azure-fluent-shadow" x1="59.719%" x2="52.691%" y1="52.313%" y2="54.864%">
          <stop offset="0%" stop-opacity=".3"/>
          <stop offset="7.1%" stop-opacity=".2"/>
          <stop offset="32.1%" stop-opacity=".1"/>
          <stop offset="62.3%" stop-opacity=".05"/>
          <stop offset="100%" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="azure-fluent-light" x1="37.279%" x2="62.473%" y1="4.6%" y2="99.979%">
          <stop offset="0%" stop-color="#3ccbf4"/>
          <stop offset="100%" stop-color="#2892df"/>
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="7" fill="#0078D4" fill-opacity="0.12"/>
      <g transform="translate(4.74, 5.35) scale(0.088)">
        <path fill="url(#azure-fluent-dark)" d="M85.343.003h75.753L82.457 233a12.08 12.08 0 0 1-11.442 8.216H12.06A12.06 12.06 0 0 1 .633 225.303L73.898 8.219A12.08 12.08 0 0 1 85.343 0z"/>
        <path fill="#0078d4" d="M195.423 156.282H75.297a5.56 5.56 0 0 0-3.796 9.627l77.19 72.047a12.14 12.14 0 0 0 8.28 3.26h68.02z"/>
        <path fill="url(#azure-fluent-shadow)" d="M85.343.003a11.98 11.98 0 0 0-11.471 8.376L.723 225.105a12.045 12.045 0 0 0 11.37 16.112h60.475a12.93 12.93 0 0 0 9.921-8.437l14.588-42.991l52.105 48.6a12.33 12.33 0 0 0 7.757 2.828h67.766l-29.721-84.935l-86.643.02L161.37.003z"/>
        <path fill="url(#azure-fluent-light)" d="M182.098 8.207A12.06 12.06 0 0 0 170.67.003H86.245c5.175 0 9.773 3.301 11.428 8.204L170.94 225.3a12.062 12.062 0 0 1-11.428 15.92h84.429a12.062 12.062 0 0 0 11.425-15.92z"/>
      </g>
    </svg>`
  },
  {
    id: 'gcp',
    name: 'GCP',
    brandColor: '#4285F4',
    badgeBg: 'rgba(66, 133, 244, 0.15)',
    textColor: '#4285F4',
    description: 'Google Cloud Platform',
    svg: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="7" fill="#4285F4" fill-opacity="0.12"/>
      <!-- Blue base -->
      <path d="M11 22.5H22C24 22.5 25.8 20.8 25.8 18.8C25.8 17 24.5 15.5 22.8 15.2" stroke="#4285F4" stroke-width="2.6" stroke-linecap="round"/>
      <!-- Red right curve -->
      <path d="M22.8 15.2C22.4 12.4 20 10.2 17.2 10.2C16 10.2 14.8 10.7 14 11.5" stroke="#EA4335" stroke-width="2.6" stroke-linecap="round"/>
      <!-- Yellow top curve -->
      <path d="M14 11.5C12.4 11.5 11 12.5 10.4 14" stroke="#FBBC04" stroke-width="2.6" stroke-linecap="round"/>
      <!-- Green left curve -->
      <path d="M10.4 14C8.6 14.3 7.2 15.9 7.2 17.8C7.2 20.2 9.2 22.2 11.6 22.2" stroke="#34A853" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'oci',
    name: 'OCI',
    brandColor: '#C74634',
    badgeBg: 'rgba(199, 70, 52, 0.15)',
    textColor: '#C74634',
    description: 'Oracle Cloud Infrastructure',
    svg: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="7" fill="#C74634"/>
      <g transform="translate(4.65, 8.75) scale(0.218)">
        <path fill="#FFFFFF" fill-rule="evenodd" clip-rule="evenodd" d="M32.97 66.559C14.77 66.56 0 51.827 0 33.622C0 15.416 14.77.632 32.97.632h38.32c18.204 0 32.963 14.784 32.963 32.99c0 18.205-14.759 32.937-32.964 32.937zm37.468-11.628c11.791 0 21.341-9.524 21.341-21.31S82.228 12.26 70.437 12.26h-36.62c-11.787 0-21.342 9.576-21.342 21.362S22.03 54.93 33.816 54.93z"/>
      </g>
    </svg>`
  },
  {
    id: 'magalu',
    name: 'MGC',
    brandColor: '#0086FF',
    badgeBg: 'rgba(0, 134, 255, 0.15)',
    textColor: '#0086FF',
    description: 'MGC (Nuvem Brasileira)',
    svg: `<img src="/assets/aistudio/image_2c6cea36.png" alt="MGC" class="w-full h-full object-contain rounded-[4px]" />`
  },
  {
    id: 'huawei',
    name: 'Huawei Cloud',
    brandColor: '#CF0A2C',
    badgeBg: 'rgba(207, 10, 44, 0.15)',
    textColor: '#CF0A2C',
    description: 'Huawei Cloud Enterprise & LATAM Infrastructure',
    svg: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="7" fill="#CF0A2C" fill-opacity="0.12"/>
      <!-- Huawei iconic 8-petal crimson fan emblem -->
      <g transform="translate(16, 21.5)">
        <path d="M-1.2 -1.6 C-3.2 -5.5 -3.6 -10.5 -1.8 -13.4 C-0.5 -11.6 -0.2 -6.4 -0.4 -1.6 Z" fill="#CF0A2C"/>
        <path d="M1.2 -1.6 C3.2 -5.5 3.6 -10.5 1.8 -13.4 C0.5 -11.6 0.2 -6.4 0.4 -1.6 Z" fill="#CF0A2C"/>
        <path d="M-2.2 -1.2 C-6.2 -4.2 -9.4 -8.2 -8.6 -11.2 C-6.2 -10.2 -3.4 -5.8 -1.4 -1.5 Z" fill="#E11D48"/>
        <path d="M2.2 -1.2 C6.2 -4.2 9.4 -8.2 8.6 -11.2 C6.2 -10.2 3.4 -5.8 1.4 -1.5 Z" fill="#E11D48"/>
        <path d="M-2.8 -0.4 C-7.6 -1.6 -11.6 -3.8 -11.8 -6.4 C-9.2 -6.4 -5.6 -3.6 -2.2 -0.9 Z" fill="#CF0A2C"/>
        <path d="M2.8 -0.4 C7.6 -1.6 11.6 -3.8 11.8 -6.4 C9.2 -6.4 5.6 -3.6 2.2 -0.9 Z" fill="#CF0A2C"/>
        <path d="M-2.6 0.5 C-6.8 1.0 -10.6 0.4 -11.4 -1.6 C-8.8 -2.1 -5.4 -0.8 -2.3 0.1 Z" fill="#9F1239"/>
        <path d="M2.6 0.5 C6.8 1.0 10.6 0.4 11.4 -1.6 C8.8 -2.1 5.4 -0.8 2.3 0.1 Z" fill="#9F1239"/>
      </g>
    </svg>`
  },
  {
    id: 'alibaba',
    name: 'Alibaba Cloud',
    brandColor: '#FF6A00',
    badgeBg: 'rgba(255, 106, 0, 0.15)',
    textColor: '#FF6A00',
    description: 'Alibaba Cloud (Aliyun) Global Cloud & AI',
    svg: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="7" fill="#FF6A00" fill-opacity="0.14"/>
      <!-- Alibaba Cloud iconic orange cloud-bracket emblem [ - ] -->
      <path d="M10.5 11H8.2C6.1 11 4.5 12.6 4.5 14.7V17.3C4.5 19.4 6.1 21 8.2 21H10.5" stroke="#FF6A00" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M21.5 11H23.8C25.9 11 27.5 12.6 27.5 14.7V17.3C27.5 19.4 25.9 21 23.8 21H21.5" stroke="#FF6A00" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M12.2 16H19.8" stroke="#FF6A00" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="9.6" cy="16" r="1.2" fill="#FF6A00"/>
      <circle cx="22.4" cy="16" r="1.2" fill="#FF6A00"/>
    </svg>`
  },
  {
    id: 'onprem',
    name: 'On-Premise',
    brandColor: '#475569',
    badgeBg: 'rgba(71, 85, 105, 0.15)',
    textColor: '#94A3B8',
    description: 'Datacenter Local & Soluções On-Premises',
    svg: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="7" fill="#1E293B"/>
      <rect x="5.5" y="6.5" width="21" height="5" rx="1.5" stroke="#94A3B8" stroke-width="1.3" fill="#334155"/>
      <circle cx="9" cy="9" r="1.1" fill="#10B981"/>
      <circle cx="12" cy="9" r="1.1" fill="#38BDF8"/>
      <line x1="16" y1="9" x2="23.5" y2="9" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round"/>
      <rect x="5.5" y="13.5" width="21" height="5" rx="1.5" stroke="#94A3B8" stroke-width="1.3" fill="#334155"/>
      <circle cx="9" cy="16" r="1.1" fill="#10B981"/>
      <circle cx="12" cy="16" r="1.1" fill="#38BDF8"/>
      <line x1="16" y1="16" x2="23.5" y2="16" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round"/>
      <rect x="5.5" y="20.5" width="21" height="5" rx="1.5" stroke="#94A3B8" stroke-width="1.3" fill="#334155"/>
      <circle cx="9" cy="23" r="1.1" fill="#10B981"/>
      <circle cx="12" cy="23" r="1.1" fill="#38BDF8"/>
      <line x1="16" y1="23" x2="23.5" y2="23" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'archimate',
    name: 'ArchiMate',
    brandColor: '#F59E0B',
    badgeBg: 'rgba(245, 158, 11, 0.15)',
    textColor: '#F59E0B',
    description: 'The Open Group ArchiMate 3.2 Enterprise Standard',
    svg: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="7" fill="#1E1B4B"/>
      <!-- ArchiMate 3 Layer Stack Glyph (Strategy, Business, Application, Tech) -->
      <rect x="6" y="7" width="20" height="4" rx="1.5" fill="#A855F7"/>
      <rect x="6" y="13" width="20" height="4" rx="1.5" fill="#EAB308"/>
      <rect x="6" y="19" width="20" height="4" rx="1.5" fill="#38BDF8"/>
      <rect x="6" y="25" width="20" height="4" rx="1.5" fill="#4ADE80"/>
      <!-- Small linking vertical line -->
      <line x1="16" y1="9" x2="16" y2="27" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>
    </svg>`
  },
  {
    id: 'togaf',
    name: 'TOGAF',
    brandColor: '#0D9488',
    badgeBg: 'rgba(13, 148, 136, 0.15)',
    textColor: '#0D9488',
    description: 'The Open Group Architecture Framework (ADM)',
    svg: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="7" fill="#134E4A"/>
      <!-- TOGAF ADM Circular Cycle -->
      <circle cx="16" cy="16" r="10" stroke="#2DD4BF" stroke-width="2" stroke-dasharray="3 2" fill="none"/>
      <!-- Central Preliminary / Requirements node -->
      <circle cx="16" cy="16" r="4.5" fill="#2DD4BF"/>
      <text x="16" y="18.5" fill="#134E4A" font-size="6" font-weight="900" text-anchor="middle">A</text>
      <!-- Phase nodes on circumference -->
      <circle cx="16" cy="6" r="2" fill="#5EEAD4"/>
      <circle cx="26" cy="16" r="2" fill="#5EEAD4"/>
      <circle cx="16" cy="26" r="2" fill="#5EEAD4"/>
      <circle cx="6" cy="16" r="2" fill="#5EEAD4"/>
    </svg>`
  },
  {
    id: 'c4',
    name: 'C4 Model',
    brandColor: '#1168BD',
    badgeBg: 'rgba(17, 104, 189, 0.15)',
    textColor: '#60A5FA',
    description: 'C4 Model (Context, Containers, Components, Code)',
    svg: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="7" fill="#0A2540"/>
      <!-- 4 Zoomed Quadrant Blocks of C4 Model -->
      <rect x="6" y="6" width="9" height="9" rx="2" fill="#1168BD"/>
      <rect x="17" y="6" width="9" height="9" rx="2" fill="#438DD5"/>
      <rect x="6" y="17" width="9" height="9" rx="2" fill="#85BBF0"/>
      <rect x="17" y="17" width="9" height="9" rx="2" fill="#BAE6FD"/>
      <!-- C4 Bold Text -->
      <text x="16" y="21" fill="#FFFFFF" font-size="9" font-weight="900" font-family="monospace" text-anchor="middle" opacity="0.9">C4</text>
    </svg>`
  }
];

export const getCloudProviderMeta = (provider: string): CloudProviderMeta | undefined => {
  const norm = (provider || '').toLowerCase().trim();
  const normalizedId =
    norm === 'mgc' || norm === 'magalu cloud'
      ? 'magalu'
      : norm === 'huawei cloud' || norm === 'huaweicloud'
      ? 'huawei'
      : norm === 'alibaba cloud' || norm === 'alicloud' || norm === 'aliyun'
      ? 'alibaba'
      : norm;
  return CLOUD_PROVIDERS_LIST.find((p) => p.id === normalizedId || p.name.toLowerCase() === norm);
};

export const getCloudLogoSvg = (provider: string): string => {
  const meta = getCloudProviderMeta(provider);
  return meta ? meta.svg : '';
};
