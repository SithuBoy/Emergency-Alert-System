import { StatusBar } from 'expo-status-bar';
import { StatusScreen } from './src/screens/StatusScreen';

export default function App(): React.JSX.Element {
  return (
    <>
      <StatusScreen />
      <StatusBar style="auto" />
    </>
  );
}
