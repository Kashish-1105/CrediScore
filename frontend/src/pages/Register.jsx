import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Terminal } from 'lucide-react';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [githubUsername, setGithubUsername] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      await register(email, password, githubUsername);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <Terminal size={48} className="text-[var(--primary)] mb-4" />
        <h2 className="mt-6 text-center text-3xl font-extrabold text-[var(--text)]">Create your account</h2>
        <p className="mt-2 text-center text-sm text-[var(--text-muted)]">
          Already have an account? <Link to="/login" className="font-medium text-[var(--primary)] hover:text-blue-500">Sign in here</Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="card py-8 px-4 sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-md text-sm">{error}</div>}
            
            <div>
              <label className="block text-sm font-medium text-[var(--text-muted)]">Email address</label>
              <div className="mt-1">
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-[var(--border-subtle)] rounded-md shadow-sm bg-[var(--bg)] text-[var(--text)] focus:outline-none focus:ring-[var(--primary)] focus:border-[var(--primary)] sm:text-sm" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text-muted)]">GitHub Username</label>
              <div className="mt-1">
                <input type="text" required value={githubUsername} onChange={(e) => setGithubUsername(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-[var(--border-subtle)] rounded-md shadow-sm bg-[var(--bg)] text-[var(--text)] focus:outline-none focus:ring-[var(--primary)] focus:border-[var(--primary)] sm:text-sm" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text-muted)]">Password</label>
              <div className="mt-1">
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-[var(--border-subtle)] rounded-md shadow-sm bg-[var(--bg)] text-[var(--text)] focus:outline-none focus:ring-[var(--primary)] focus:border-[var(--primary)] sm:text-sm" />
              </div>
            </div>

            <div>
              <button disabled={loading} type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-[0_0_15px_rgba(37,99,235,0.3)] text-sm font-medium text-white bg-[var(--primary)] hover:bg-blue-600 focus:outline-none disabled:opacity-50 transition-colors">
                {loading ? 'Creating...' : 'Register'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
