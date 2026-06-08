import GlobalStyle from './GlobalStyle';
import Modal from './components/Modal';
import { AppWrapper, AppTitle, AppSubtitle } from './components/Modal.styled';
 
function App() {
  return (
    <>
      <GlobalStyle />
      <AppWrapper>
        <AppTitle>Modalka</AppTitle>
        <AppSubtitle>Simple Modalka</AppSubtitle>
        <Modal />
      </AppWrapper>
    </>
  );
}
 
export default App;