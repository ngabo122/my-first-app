function SkillCard({ name, level }) {
  return (
    <div style={{
      backgroundColor: '#1e2d3d',
      padding: '20px',
      borderRadius: '10px',
      textAlign: 'center',
      color: 'white',
      width: '150px'
    }}>
      <h3 style={{ margin: '0 0 10px 0' }}>{name}</h3>
      <p style={{ color: '#4fc3f7', margin: 0 }}>{level}</p>
    </div>
  );
}

export default SkillCard;