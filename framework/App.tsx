import LoginForm from './LoginForm';

function App() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>Вход в аккаунт</h1>
      </header>
      <main>
        <LoginForm />
      </main>
      <footer className="page-footer">
        <p>My-app 2026</p>
      </footer>
    </div>
  );
}

export default App;