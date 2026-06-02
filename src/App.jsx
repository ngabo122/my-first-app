import ProfileCard from './ProfileCard';
import About from './About';
import SkillsList from './SkillsList';
import Services from './Services';
import Portfolio from './Portfolio';
import Contact from './Contact';
import Dashboard from './Dashboard';

function App() {
  const isDashboard = window.location.pathname === '/dashboard';

  if (isDashboard) return <Dashboard />;

  return (
    <div>
      <ProfileCard />
      <About />
      <SkillsList />
      <Services />
      <Portfolio />
      <Contact />
    </div>
  );
}

export default App;