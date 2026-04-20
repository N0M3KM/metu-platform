export default function Users() {
  const users = [
    {
      id: '#U-10294',
      name: 'Julian Thorne',
      handle: '@j_thorne_curates',
      role: 'Seller',
      email: 'julian.t@midnight.art',
      joined: 'Dec 20, 2023',
      buyerRating: 3,
      sellerRating: 4,
      gender: 'Male, 28y',
      location: 'Paris, FR',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYiGW6sd8sKQKzdOMaVTJBtz46UpAq_7SkOCNZX1xNDgNsllUoMdKhbR1h0pVp1pP5t9anwtvxa5E9E03jiGshV5WczzQCBMWlweLaIW7lGudckyCEKvdjJ9SBbNrtN-qTTIyJZQ1lp69Aem_OBLUJAZuaX6f4PXLumgSpulTQ8GKh-0o8hvA18Jc3vTJko4cEED8ZfLmX7ryzwVHTQtJZx9Lg-lU9cWzJ8tRgsFE8Fx9wYeNX-AkXG38GG0_8bFL4snUYZC8KNAY',
    },
    {
      id: '#U-10295',
      name: 'Elena Volkov',
      handle: '@elena_admin',
      role: 'Admin',
      email: 'e.volkov@internal.net',
      joined: 'Jan 05, 2024',
      buyerRating: null,
      sellerRating: null,
      gender: 'Female, 34y',
      location: 'London, UK',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKw6T4_er337guaHMrYFCiSB-aKnheoQSvzXF0WUqMSYdjZauOPeRNu5BgOMMmzTNSrRzAVUIojPCFXehgI9UAbKJkMBLg4YIYUwnoopbHLmt8qnQw0087Pwf_LZmSTSGz7HfQx1K-z2sQHirZR7RvZAVG81PRAxgG3zuMzyYoApNCLjFg2b5iGRf3XSkKr5W_zWsvhzV3lKFPg3-eCtj3HxD49CSw00HHq3APQ6EiOtZYer2o8dRT8ssU8bzW4hvp2Qk3qEJfTVA',
    },
    {
      id: '#U-10296',
      name: 'Marcus Zheng',
      handle: '@marcus_collector',
      role: 'Buyer',
      email: 'zheng.m@gmail.com',
      joined: 'Feb 12, 2024',
      buyerRating: 5,
      sellerRating: null,
      gender: 'Male, 41y',
      location: 'Singapore, SG',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHpAwIEciVcM4Rn_rgwyrVrMK6RBD2oy9fDFLywLBjWdTA9u3ql1zJq4fvjkcAeutJgppVHBrCOC3gVV9uA61noN-Y3gXz5CgEzlJRS9OD6ExkzHI-2ReCUAyMtt22SYhnWPDSI2VFgTLFoVWldgegdZcgHs4VH_WlkXeKP57vl3_pRmApAVRd4BSBI2mnEcuACkQAHgTBAw2ycPTuPlMLB9-t2d6yuf_DG_OawlK2PtJcSBTQHlQQeMP9ePrNhCbfYwiesApGyps',
    },
    {
      id: '#U-10297',
      name: 'Sophia Mendez',
      handle: '@sm_studio',
      role: 'Seller',
      email: 'sophia@mendez.art',
      joined: 'Mar 01, 2024',
      buyerRating: 2,
      sellerRating: 3,
      gender: 'Female, 25y',
      location: 'Madrid, ES',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGgHbyWqrObFHGnskDT9J5ITSWNcqw5H_u3QGhXQW3n85RovBStwJPoltqOtmTLa_G4Ab0aaZbF7vIXc9ie1KkXUnacQTcEbRRt9LYyX3jdy1UdVsApVvfLG5Ezm8hZlnCs2VQWmWrWGVinvntTIin7jB3xsOjenut75pkndzwRuSzipriappMzaVk5HA1hRHEkpB2dl3zu28v3W7FSOVDzY60vNg9LiQcoC0YoakpcpLSU_jXCFhYFdOakOwU7cc4UXiJuOvLH4M',
    },
  ];

  const roleBadge = (role: string) => {
    const styles: Record<string, string> = {
      Seller: 'bg-primary/10 text-primary',
      Admin: 'bg-white/10 text-white',
      Buyer: 'bg-zinc-700 text-white',
    };
    return `px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${styles[role] ?? 'bg-zinc-700 text-white'}`;
  };

  const StarRow = ({ label, count }: { label: string; count: number }) => (
    <div className="flex items-center gap-2">
      <span className="text-[9px] text-zinc-500 w-10">{label}</span>
      <div className="flex text-primary">
        {[...Array(count)].map((_, i) => (
          <span key={i} className="icon-[mdi--star] text-[10px]" />
        ))}
      </div>
    </div>
  );

  return (
    <div className="p-8 text-white font-body">

      {/* Header & Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="md:col-span-2 flex flex-col justify-end">
          <h2 className="text-4xl font-headline font-bold tracking-tight">User Directory</h2>
          <p className="text-zinc-500 mt-2">Manage permissions and oversee the curator community.</p>
        </div>
        <div className="bg-zinc-900/80 p-6 rounded-xl flex items-center justify-between border border-white/5 group">
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-widest font-label">Total Users</p>
            <h3 className="text-3xl font-headline font-extrabold text-primary mt-1">12,842</h3>
          </div>
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <span className="icon-[mdi--account] text-primary text-2xl" />
          </div>
        </div>
        <div className="bg-zinc-900/80 p-6 rounded-xl flex items-center justify-between border border-white/5 group">
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-widest font-label">Active Sellers</p>
            <h3 className="text-3xl font-headline font-extrabold text-white mt-1">1,024</h3>
          </div>
          <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
            <span className="icon-[mdi--storefront-outline] text-white text-2xl" />
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-zinc-900/50 p-4 rounded-xl flex flex-wrap items-center gap-4 mb-6 border border-white/5">
        <div className="flex items-center gap-2">
          <span className="icon-[mdi--filter-outline] text-zinc-500 text-sm" />
          <span className="text-sm font-bold text-zinc-500">Filters:</span>
        </div>
        <select className="bg-zinc-900 border border-white/10 text-sm text-white rounded-lg px-4 py-2 focus:ring-primary outline-none">
          <option>All Roles</option>
          <option>Admin</option>
          <option>Seller</option>
          <option>Buyer</option>
        </select>
        <select className="bg-zinc-900 border border-white/10 text-sm text-white rounded-lg px-4 py-2 focus:ring-primary outline-none">
          <option>All Countries</option>
          <option>USA</option>
          <option>UK</option>
          <option>France</option>
          <option>Japan</option>
        </select>
        <div className="flex-1" />
        <button className="text-sm text-primary hover:underline font-bold flex items-center gap-1">
          <span className="icon-[mdi--refresh] text-sm" />
          Reset Filters
        </button>
      </div>

      {/* Table */}
      <div className="bg-zinc-900/80 rounded-xl overflow-hidden shadow-2xl border border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-800/50 border-b border-white/5">
                {['UserID', 'Curator', 'Role', 'Contact', 'Rankings', 'Demographics', 'Actions'].map((h) => (
                  <th key={h} className="px-6 py-4 text-[10px] uppercase tracking-widest text-zinc-500 font-label">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-4 text-xs font-mono text-zinc-500">{user.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={user.image}
                        alt={user.name}
                        className="w-10 h-10 rounded-lg object-cover grayscale group-hover:grayscale-0 transition-all border border-white/10"
                      />
                      <div>
                        <p className="text-sm font-bold text-white leading-none">{user.name}</p>
                        <p className="text-xs text-zinc-500 mt-1">{user.handle}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={roleBadge(user.role)}>{user.role}</span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-white truncate max-w-[150px]">{user.email}</p>
                    <p className="text-[10px] text-zinc-500 mt-1">Joined {user.joined}</p>
                  </td>
                  <td className="px-6 py-4">
                    {user.role === 'Admin' ? (
                      <span className="text-[10px] text-zinc-500 italic">Internal Staff</span>
                    ) : (
                      <div className="flex flex-col gap-1">
                        {user.buyerRating && <StarRow label="BUYER" count={user.buyerRating} />}
                        {user.sellerRating ? (
                          <StarRow label="SELLER" count={user.sellerRating} />
                        ) : user.role === 'Buyer' ? (
                          <span className="text-[9px] text-zinc-600">NOT SELLER</span>
                        ) : null}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-[11px] text-white leading-tight">
                      <p>{user.gender}</p>
                      <p className="text-zinc-500">{user.location}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                      <button className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-primary hover:bg-primary/10 transition-all">
                        <span className="icon-[mdi--square-edit-outline] text-lg" />
                      </button>
                      <button className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-red-500 hover:bg-red-500/10 transition-all">
                        <span className="icon-[mdi--delete-outline] text-lg" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-zinc-900/50 px-6 py-4 flex items-center justify-between border-t border-white/5">
          <p className="text-xs text-zinc-500">
            Showing <span className="text-white font-bold">1-4</span> of <span className="text-white font-bold">12,842</span> curators
          </p>
          <div className="flex items-center gap-1">
            <button disabled className="w-8 h-8 rounded border border-white/10 flex items-center justify-center text-zinc-500 disabled:opacity-30">
              <span className="icon-[mdi--chevron-left] text-lg" />
            </button>
            {[1, 2, 3].map((p) => (
              <button key={p} className={`w-8 h-8 rounded text-xs font-bold ${p === 1 ? 'bg-primary text-black' : 'border border-white/10 text-white hover:bg-zinc-800'}`}>
                {p}
              </button>
            ))}
            <span className="text-zinc-500 px-2">...</span>
            <button className="w-8 h-8 rounded border border-white/10 text-white hover:bg-zinc-800 text-xs">321</button>
            <button className="w-8 h-8 rounded border border-white/10 flex items-center justify-center text-zinc-500 hover:bg-zinc-800">
              <span className="icon-[mdi--chevron-right] text-lg" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}