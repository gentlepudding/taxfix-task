import React from 'react';
import { SearchContainer } from './components/SearchContainer/SearchContainer';
import { GlobalStyle, Page, Frame, Header, MainContent } from './App.styles';

function App() {
  return (
    <>
      <GlobalStyle />
      <Page>
        <Frame>
          <Header>
            <SearchContainer />
          </Header>
          <MainContent>
            <h2>Taxfix task</h2>
            <p>Let's find some books!</p>
          </MainContent>
        </Frame>
      </Page>
    </>
  );
}

export default App;
