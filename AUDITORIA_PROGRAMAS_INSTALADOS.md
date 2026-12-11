# Auditoria de programas instalados — C:\Users\USER
**Fecha:** 2026-12-10  **SO:** Windows 11 Pro  **Shell:** PowerShell 5.1

Metodo: registro HKLM/HKCU (Uninstall), winget list y Get-AppxPackage.
No se usaron `Get-WmiObject Win32_Product` (lento y puede disparar reparaciones de MSI).

---

## 1. Resumen ejecutivo

| Categoria | Cantidad |
|---|---|
| Programas de usuario (registro ARP) | ~135 |
| Paquetes winget | ~110 |
| Apps de sistema Windows (Appx/SystemApps) | ~90 (no desinstalables sin riesgo) |
| Total aproximado | 330+ |

Conclusión: el sistema esta sobredotado de runtimes duplicados (Python x3, .NET 8 y 10, VC++ redistributables x5), navegadores x4, editores de codigo duplicados (VS Code Win32 + MSIX) y varias utilidades de procedencia dudosa (Glary, HitPaw, Freebuff, AutoClaw, ZCode). Hay candidatos claros a desinstalacion.

---

## 2. Programas de usuario — clasificacion por utilidad

### 2.1 Imprescindibles / utiles (mantener)
- **Node.js 26.12.1** — runtime JS, usado por herramientas de desarrollo.
- **Python 3.14.7** — mantener solo la version mas reciente (ver duplicados abajo).
- **Python Launcher 3.15** — gestionar versiones de Python.
- **CMake 4.4.4** — build nativo.
- **GitHub CLI 2.106.1** — `gh`, desarrollo.
- **OpenCode CLI 2.4.3** / **OpenCode Desktop 2.4.5** — CLI + GUI (complementarios).
- **Codex CLI 0.174.0** — OpenAI CLI.
- **RipGrep MSVC 16.0.0** — busqueda rapida de codigo.
- **Rclone 1.76.0** — sincronizacion de nube (Drive, etc.).
- **rustup 1.29.3** — toolchain Rust.
- **Vulkan SDK 1.4.363.0** — desarrollo grafico/3D.
- **WinFsp 2026** + **SSHFS-Win** — montaje de SSHFS/red.
- **WireGuard 1.1.1** — VPN.
- **VLC 3.0.24** — reproductor multimedia.
- **Mp3tag 3.37** — etiquetado de audio.
- **WizTree 4.34** — analisis de disco (util para limpieza).
- **LibreOffice 26.8.3.1** — suite ofimatica.
- **Ollama 0.40.21** — ejecucion de modelos LLM locales.
- **Locally Uncensored 3.0.10** — ejecutor de modelos locales (revisar si se usa).
- **Logitech G HUB** — perifericos Logitech (solo si tienes hardware Logitech G).
- **cloudflared 2026.12.0** — tuneles Cloudflare.
- **Microsoft Azure CLI 2.94.0** — gestion de Azure.
- **Google Cloud SDK** — gestion de GCP.
- **Microsoft Build of OpenJDK 21** — Java para desarrollo.
- **Microsoft .NET SDK / Runtime 8.0.x y 10.0.x** — si desarrollas en .NET (ver duplicados).
- **Windows SDK 10.0.26100.9457** + **Visual Studio Build Tools 2022** — compilacion nativa/Windows.
- **Microsoft Visual Studio Code 1.149.0** — editor principal (eliminar la copia MSIX duplicada).
- **Google Chrome 158** — navegador principal.
- **Microsoft Edge** — navegador del sistema (no desinstalar).
- **Google Drive 134.0.1.0** — sincronizacion de archivos.

### 2.2 Redundantes / versiones duplicadas (desinstalar la mas antigua)

| Programa | Versiones instaladas | Recomendacion |
|---|---|---|
| Audacity | 3.7.9 y 4.0.2 | Mantener **4.0**, desinstalar 3.7.9 |
| Python | 3.12.10, 3.14.6, 3.14.7 | Mantener **3.14.7**, desinstalar 3.12.10 y 3.14.6 (incluye todos sus componentes: StdLib, Dev Libs, pip, Tcl/Tk, Test Suite, Executables, Documentation, Add to Path) |
| Python Launcher | 3.14.7 y 3.15.2 | Mantener **3.15.2**, desinstalar 3.14.7 |
| .NET Host / Runtime / Desktop / Targeting Pack | 8.0.28, 8.0.34, 10.0.9, 10.0.15 (x64 y x86) | Mantener solo las usadas. Si no desarrollas .NET activamente, considerar quitar runtimes 8.0.x antiguos. No desinstalar el runtime que usa una app instalada. |
| Microsoft Visual C++ Redistributable | 2010 x86, 2013 x64, 2022 x64/x86 (min/add/debug) v14.52.37029 | Mantener minimos necesarios (2022 x64 min + add). Los debug runtime solo si desarrollas en C++. |
| VS Code | Win32 1.149.0 + MSIX Appx 1.0.149.0 | Mantener Win32, desinstalar copia MSIX |
| WindowsAppRuntime | 1.2, 1.5, 1.6, 1.7, 1.8, 2 | Son del sistema, no tocarlos |

### 2.3 Navegadores sobrantes (mantener 1-2)
- **Google Chrome 158** — principal.
- **Brave 158.1.100.62** — alternativo orientado privacidad.
- **Comet (Perplexity) 158.0.8127.333** — navegador basado en Chromium con IA integrada; redundante si usas Chrome/Brave. Candidato a desinstalacion si no se usa.
- **Perplexity App (MSIX)** — app web de Perplexity; redundante con Comet y con la web.
- **Microsoft Edge** — del sistema, no desinstalar.

### 2.4 Utilidades de procedencia dudosa / poco utiles (candidatos a desinstalacion)
- **Glary Utilities 6.48** — "PC cleaner" de utilidad cuestionable, a menudo se considera bloatware/scware.
- **HitPaw Univd 5.0.2** — convertidor de video de pago; si no se usa habitualmente, desinstalar (FFmpeg/VLC cubren la mayoría de necesidades).
- **MixPad 14.29** + **WavePad 24.59** (NCH Software) — herramientas de audio de pago/shareware; Audacity y VLC las cubren.
- **Free Virtual Keyboard 6.0.0.0** — teclado virtual; solo util si no tienes teclado fisico.
- **Freebuff 0.0.209** — origen poco claro, baja utilidad evidente.
- **AutoClaw 2.6.1** (Zhipu AI) y **ZCode 4.1.2** (Zhipu AI) — herramientas de IA chinas; desinstalar si no se usan.
- **RustDesk 1.5.0** — acceso remoto; solo mantener si se necesita acceso remoto entrante (riesgo de seguridad si queda expuesto).

### 2.5 Herramientas de desarrollo CLI (mantener si se usan)
- **crush 0.103.0** (charmbracelet) — TUI, actualizable a 0.105.0.
- **Oh My Posh 33.4.2.0** — prompt de PowerShell.
- **Terminal Windows 1.25.2733.0** — terminal (actualizable).
- **PowerShell 7.7.0.0** — actualizable a 7.7.1.0.
- **GitHub Copilot 1.6.2** (desktop) + **GitHub Copilot CLI 1.0.121** — herramientas de IA para codigo.
- **Gemini 1.26.0** — cliente de escritorio de Google.
- **MiMoCode 0.1.18** — IDE de Xiaomi (relevante segun tu ecosistema).
- **Open Design 0.27.4** — unclear utility.
- **Dev Home** — herramienta de Microsoft para desarrolladores de Windows.

### 2.6 Componentes del sistema y drivers (NO tocar)
- Intel Wireless Bluetooth, Intel DSA, WebView2 Runtime, Visual C++ redistributables de sistema, Universal CRT, Windows SDK (partes del sistema), Application Verifier, DiagnosticsHub, Windows App Certification Kit, MECANISMOS de Windows (ShellExperienceHost, LockApp, Photos, Calculator, Notepad, Store, Teams, OneDrive, Spotify, etc.), speech packs, language packs, WinAppRuntime, .Net Native, VCLibs.

---

## 3. Paquetes con actualizacion disponible (winget)

| Paquete | Instalado | Disponible |
|---|---|---|
| Claude (Anthropic) | 18.19841.1.0 | 18.35363.2 |
| crush | 0.103.0 | 0.105.0 |
| GitHub Copilot CLI | 1.0.121 | 1.0.124 |
| Glary Utilities | 6.48.0.52 | 6.50.0.54 |
| Google Cloud SDK | Unknown | 595.0.0 |
| Microsoft Azure CLI | 2.94.0 | 2.94.1 |
| PowerShell | 7.7.0.0 | 7.7.1.0 |
| Python Install Manager | 26.4.240.0 | 26.5.240.0 |
| Rclone | 1.76.0 | 1.76.1 |
| Terminal Windows | 1.25.2733.0 | 1.25.3131.0 |
| Visual Studio Build Tools | 17.14.45 | 17.14.46 |
| ZCode | 4.1.2 | 4.2.0 |
| OpenCode Desktop | 2.4.5 | 2.5.1 |

---

## 4. Plan de accion recomendado (desinstalaciones seguras)

Ejecutar como Administrador. Comandos de ejemplo (PowerShell):

```powershell
# Audacity 3.7.9 (mantener 4.0)
winget uninstall "Audacity.Audacity" --version 3.7.9

# Python 3.12.10 y 3.14.6 (mantener 3.14.7) — desinstalar componentes individuales
winget uninstall "Python.Python.3.12" ...
winget uninstall "Python.Python.3.14" ... (versiones específicas)

# Python Launcher 3.14.7 (mantener 3.15.2)
winget uninstall "Python.Launcher" --version 3.14.7

# VS Code MSIX duplicado (mantener Win32)
Get-AppxPackage Microsoft.VisualStudioCode | Remove-AppxPackage

# Navegador redundante
winget uninstall "Perplexity.Comet"

# Utilidades dudosas
winget uninstall "Glarysoft.GlaryUtilities"
winget uninstall "HitPaw.HitPawUnivd"
winget uninstall "Freebuff.Freebuff"
winget uninstall "ZhipuAI.AutoClaw"
winget uninstall "ZhipuAI.ZCode"
```

## 5. Criterio de decision

Mantener si cumple al menos uno:
1. Lo usaste en los ultimos 30 dias.
2. Es dependencia de otro programa que usas (runtimes, redistributables, SDK).
3. Es controlador de hardware conectado (Logitech G HUB, Synaptics, Intel Bluetooth).

Desinstalar si:
- Es version duplicada de algo ya instalado (Python, Audacity, VS Code).
- Es navegador/cliente que duplican funcion (Comet, Perplexity app).
- Es "PC cleaner" o utilidad de procedencia opaca (Glary, Freebuff).
- No reconoces el editor y no recuerdas haberlo instalado (AutoClaw, ZCode, Freebuff).

---

Informe generado en: `C:\Users\USER\AUDITORIA_PROGRAMAS_INSTALADOS.md`
