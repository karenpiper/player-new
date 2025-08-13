import { PlaylistModule } from './components/PlaylistModule';

export default function App() {
  return (
    <div className="min-h-screen bg-background dark flex items-center justify-center p-8" style={{
      background: 'linear-gradient(135deg, #0d2818 0%, #052e16 50%, #0a1f0f 100%)'
    }}>
      <PlaylistModule />
    </div>
  );
}