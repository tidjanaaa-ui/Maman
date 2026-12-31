import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Une erreur inattendue est survenue.',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App error boundary caught:', error, info);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen w-full items-center justify-center bg-[#06110E] p-6 text-center text-[#FBF7EF]">
          <div className="max-w-md rounded-[6px] border border-[#D4AF63]/45 bg-[#0C201A] p-8">
            <h1 className="font-display text-2xl text-[#F2D89B]">Hommage à Maman</h1>
            <p className="mt-3 font-letter text-lg text-[#F3ECDD]/85">
              Un souci passager empêche l’affichage de la page.
            </p>
            <p className="mt-2 font-label text-xs text-[#D4AF63]/75">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 cursor-pointer rounded-full bg-[#D4AF63] px-6 py-2.5 font-label text-xs font-medium tracking-[0.12em] text-[#1D1712] uppercase"
            >
              Recharger la page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
