import { ShoppingBag, Users, Shield, Truck } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <ShoppingBag className="text-blue-600" size={32} />,
      title: 'Qualite Premium',
      description: 'Nous selectionnons rigoureusement chaque produit pour vous garantir la meilleure qualite.'
    },
    {
      icon: <Truck className="text-green-600" size={32} />,
      title: 'Livraison Rapide',
      description: 'Livraison gratuite a partir de 50 EUR. Vos commandes livrees en 24 a 48h.'
    },
    {
      icon: <Shield className="text-orange-600" size={32} />,
      title: 'Paiement Securise',
      description: 'Vos transactions sont protegees par un chiffrement SSL de derniere generation.'
    },
    {
      icon: <Users className="text-purple-600" size={32} />,
      title: 'Support Client',
      description: 'Notre equipe est disponible 7j/7 pour repondre a toutes vos questions.'
    },
  ];

  const team = [
    { name: 'Sarah Martin', role: 'CEO & Fondatrice', avatar: 'SM' },
    { name: 'Lucas Bernard', role: 'Directeur Technique', avatar: 'LB' },
    { name: 'Emma Dupont', role: 'Responsable Marketing', avatar: 'ED' },
    { name: 'Noah Petit', role: 'Designer UI/UX', avatar: 'NP' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Hero ── */}
      <div className="bg-sky-900 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">A propos de Nexcart</h1>
        <p className="text-sky-300 max-w-xl mx-auto text-lg">
          Votre destination shopping de confiance depuis 2022
        </p>
      </div>

      {/* ── Notre histoire ── */}
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Notre Histoire</h2>
        <p className="text-gray-600 leading-relaxed text-lg mb-4">
          Nexcart est nee d'une passion pour le commerce en ligne et d'une volonte de rendre le shopping plus simple, plus rapide et plus agreable pour tous.
        </p>
        <p className="text-gray-600 leading-relaxed text-lg">
          Depuis notre lancement, nous avons aide des milliers de clients a trouver les produits qu'ils aiment, avec une experience d'achat sans friction et un service client exceptionnel.
        </p>
      </div>

      {/* ── Nos valeurs ── */}
      <div className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Nos Valeurs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => (
              <div key={idx} className="text-center p-6 rounded-2xl bg-gray-50 hover:shadow-md transition">
                <div className="flex justify-center mb-4">{val.icon}</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{val.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="bg-sky-900 text-white py-16 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: '10K+', label: 'Clients satisfaits' },
            { number: '500+', label: 'Produits disponibles' },
            { number: '50+', label: 'Marques partenaires' },
            { number: '99%', label: 'Avis positifs' },
          ].map((stat, idx) => (
            <div key={idx}>
              <p className="text-4xl font-bold text-sky-400 mb-1">{stat.number}</p>
              <p className="text-sm text-sky-200">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Equipe ── */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Notre Equipe</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">
                {member.avatar}
              </div>
              <h3 className="font-bold text-gray-800">{member.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;