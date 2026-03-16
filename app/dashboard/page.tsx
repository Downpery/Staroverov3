import Layout from '../components/layout';
import ProfileCard from '../components/ProfileCard';
import AccountCard from '../components/AccountCard';
import BillCard from '../components/BillCard';

const DashboardPage = () => {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-semibold mb-6">Мой финансовый аккаунт</h1>
        <p className="text-sm text-gray-500 mb-8">Добро пожаловать.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProfileCard />
          <AccountCard />
          <BillCard />
        </div>
      </div>
    </Layout>
  );
};

export default DashboardPage;