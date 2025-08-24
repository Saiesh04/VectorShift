import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { Topbar } from './topbar';

function App() {
  return (
    <div style={{display:'grid', gridTemplateRows:'auto 1fr auto', gap:12, padding:16}}>
      <Topbar />
      <PipelineToolbar />
      <PipelineUI />
      <div style={{ display:'flex', justifyContent:'center', padding:'8px 0' }}>
        <SubmitButton />
      </div>
    </div>
  );
}

export default App;
