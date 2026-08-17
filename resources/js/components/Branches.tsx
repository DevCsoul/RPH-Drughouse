import { useState } from 'react'

const branches = [
   {
    id: 1,
    name: 'Main Branch',
    address: 'Corner Salazar and Justice Romualdez Street, Tacloban City, Leyte',
    contact: '(053) 234-5678',
    hours: '8am - 5pm',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.215647372864!2d125.0009632!3d11.245540799999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x330870d147f266fd%3A0xec3079f91904eea2!2sRph%20Drughouse!5e0!3m2!1sen!2sph!4v1786966729005!5m2!1sen!2sph',
  },

  {
    id: 2,
    name: 'Branch 2',
    address: 'Justice Romualdez St, Tacloban City, 6500 Leyte',
    contact: '(053) 123-4567',
    hours: '8am - 5pm',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.205167416766!2d125.00143750000001!3d11.2463125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3308712e4349f221%3A0xb54d915828e51192!2sRPH%20DRUGHOUSE!5e0!3m2!1sen!2sph!4v1786966789173!5m2!1sen!2sph',
  },
 
  {
    id: 3,
    name: 'Branch 3',
    address: 'Brgy. Nalibunan, Abuyog, Leyte',
    contact: '(053) 345-6789',
    hours: '8am - 5pm',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.8766244419085!2d125.01233839999999!3d10.743990900000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3307bb80030620bb%3A0x84fc20d5ff6d7de0!2sRPh%20Drughouse!5e0!3m2!1sen!2sph!4v1786966837301!5m2!1sen!2sph',
  },
]

export default function Branches() {
  const [activeBranch, setActiveBranch] = useState(branches[0])

  return (
    <>
      {/* ── Where are we located (blue banner) ── */}
      <section className="bg-blue-600 py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          {/* Text */}
          <div className="flex-1 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Where are we located?</h2>
            <p className="text-white/80 text-sm leading-relaxed max-w-xs">
              Niones Building, Caibaan Road, Corner 1, Tacloban City,
              6500 Leyte. Behind CitiHardware
            </p>
          </div>

          {/* Map embed */}
          <div className="flex-1 w-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d978.3937973930203!2d124.9928868543623!3d11.219033885601961!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x330876e03a82cfc9%3A0x5a2e0fe5d90b2c3c!2s6X9V%2BJF9%2C%201%2C%20Tacloban%20City%2C%20Leyte!5e0!3m2!1sen!2sph!4v1786967022040!5m2!1sen!2sph"
              className="w-full h-84
              rounded-2xl shadow-lg border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ── Our Branches ── */}
      <section id="branches" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-10">
            Our Branches
          </h2>

          <div className="flex flex-col md:flex-row gap-10">
            {/* Branch list */}
            <div className="flex-1 space-y-8">
              {branches.map((branch) => (
                <div key={branch.id} className="flex gap-4">
                  {/* Blue dot */}
                  <div className="mt-1 shrink-0">
                    <span className={`block w-3.5 h-3.5 rounded-full mt-1 transition-colors ${activeBranch.id === branch.id ? 'bg-blue-600' : 'bg-blue-300'}`} />
                  </div>

                  {/* Info */}
                  <div>
                    <h3 className="font-bold text-gray-900 text-base mb-1">
                      {branch.name} -{' '}
                      <button
                        onClick={() => setActiveBranch(branch)}
                        className="text-green-500 hover:text-green-600 font-bold transition-colors cursor-pointer"
                      >
                        Map
                      </button>
                    </h3>
                    <p className="text-gray-600 text-sm">Address: {branch.address}</p>
                    <p className="text-gray-600 text-sm">Contact: {branch.contact}</p>
                    <p className="text-gray-600 text-sm">Business hours: {branch.hours}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps embed — updates on branch click */}
            <div className="flex-1">
              <iframe
                key={activeBranch.id}
                src={activeBranch.mapUrl}
                className="w-full h-80 rounded-2xl shadow-md border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}