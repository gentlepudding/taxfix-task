import styled, { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  code {
    font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
      monospace;
  }
`;

export const Page = styled.div`
  min-height: 100vh;
  background-color: #e9ecef;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 40px;
`;

export const Frame = styled.div`
  width: 100%;
  max-width: 1000px;
  height: 600px;
  background-color: #ffffff;
  border: 2px solid #339af0;
  border-radius: 4px;
`;

export const Header = styled.header`
  display: flex;
  justify-content: flex-end;
  padding: 16px;
  background-color: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
`;

export const MainContent = styled.main`
  padding: 24px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;

  h2 {
    color: #2ecc71;
  }
`;
