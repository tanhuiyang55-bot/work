import TechText from './components/TechText.jsx';

export default function App() {
  return (
    <main className="page">
      <div className="logo-stage">
        <TechText
          text="SANLIN"
          fontWeight={600}
          fontSize={150}
          reveal="letter"
          dashLength={4}
          dashGap={2}
          specks={15}
          intro="none"
          introDuration={2}
          clickKick
          guides={false}
        />
      </div>
    </main>
  );
}
