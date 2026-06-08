// Modal.js
import { Component } from 'react';
import {
  Overlay,
  Card,
  CloseButton,
  Icon,
  Title,
  Body,
  Footer,
  SecondaryBtn,
  PrimaryBtn,
  OpenButton,
  Hint,
} from './Modal.styled.js';

class Modal extends Component {
  constructor(props) {
    super(props);
    this.state = { isOpen: false, isClosing: false };
    this.handleKeyDown      = this.handleKeyDown.bind(this);
    this.openModal          = this.openModal.bind(this);
    this.closeModal         = this.closeModal.bind(this);
    this.handleOverlayClick = this.handleOverlayClick.bind(this);
  }

  componentDidMount() {
    document.addEventListener('keydown', this.handleKeyDown);
  }

  componentWillUnmount() {
    document.removeEventListener('keydown', this.handleKeyDown);
    document.body.style.overflow = '';
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.isOpen !== this.state.isOpen) {
      document.body.style.overflow = this.state.isOpen ? 'hidden' : '';
    }
  }

  handleKeyDown(e) {
    if (e.key === 'Escape' && this.state.isOpen) this.closeModal();
  }

  openModal() {
    this.setState({ isOpen: true, isClosing: false });
  }

  closeModal() {
    this.setState({ isClosing: true });
    setTimeout(() => this.setState({ isOpen: false, isClosing: false }), 250);
  }

  handleOverlayClick(e) {
    if (e.target === e.currentTarget) this.closeModal();
  }

  render() {
    const { isOpen, isClosing } = this.state;

    return (
      <>
        <OpenButton onClick={this.openModal}>Open Modal</OpenButton>
        <Hint>or press Esc to close once it's open</Hint>

        {isOpen && (
          <Overlay
            $closing={isClosing}
            onClick={this.handleOverlayClick}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <Card $closing={isClosing}>
              <CloseButton onClick={this.closeModal} aria-label="Close modal">
                ✕
              </CloseButton>

              <Title id="modal-title">Confirm your action</Title>
              <Body>
               Hello
              </Body>

              <Footer>
                <SecondaryBtn onClick={this.closeModal}>Cancel</SecondaryBtn>
                <PrimaryBtn onClick={this.closeModal}>Confirm</PrimaryBtn>
              </Footer>
            </Card>
          </Overlay>
        )}
      </>
    );
  }
}

export default Modal;