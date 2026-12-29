const FACULTY_COORDINATORS = ['Dr. Humaira Fatima', 'Dr. Anju Shukla'];

const STUDENT_COORDINATORS = [
  {
    role: 'President',
    name: 'Piyush Singh',
    reg: null,
    phone: '7897485505',
    email: 'piyush.24bai10094@vitbhopal.ac.in',
  },
  {
    role: 'Vice President',
    name: 'Bhumika Verma',
    reg: '24MIP10048',
    phone: '9244549442',
    email: 'bhumika.24mip10048@vitbhopal.ac.in',
  },
  {
    role: 'General Secretary',
    name: 'Abhishek Mishra',
    reg: '24BAI10673',
    phone: null,
    email: 'abhishek.24bai10673@vitbhopal.ac.in',
  },
  {
    role: 'Joint Secretary',
    name: 'Aryan Mishra',
    reg: '24MIP10041',
    phone: null,
    email: 'aryan.24mip10041@vitbhopal.ac.in',
  },
];

/**
 * Quiet, compact Faculty & Student Coordinators text block right above the footer.
 */
export default function CoordinatorsSection() {
  return (
    <section
      id="coordinators"
      aria-label="Coordinators"
      className="border-t border-[#8b94c2]/15 bg-[#0b081b] px-5 py-7 text-[11px] leading-relaxed text-[#9aa3cc] sm:px-8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-[auto_1fr] sm:gap-10">
        {/* Faculty Coordinators */}
        <div>
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7f89b5]">
            Faculty Coordinator
          </p>
          <ul className="space-y-0.5 text-[#c9d0ec]">
            {FACULTY_COORDINATORS.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>

        {/* Student Coordinators */}
        <div>
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7f89b5]">
            Student Coordinator
          </p>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-1.5 md:grid-cols-2">
            {STUDENT_COORDINATORS.map((m) => (
              <li key={m.name} className="text-[#c9d0ec]">
                <span className="text-[#7f89b5]">{m.role}:</span>{' '}
                <span className="font-medium text-[#e4e8fa]">{m.name}</span>
                {m.reg && (
                  <span className="ml-1.5 text-[10px] text-[#7f89b5]">{m.reg}</span>
                )}
                {m.phone && (
                  <>
                    {' '}
                    &middot;{' '}
                    <a
                      href={`tel:${m.phone}`}
                      className="text-[#9aa3cc] transition hover:text-[#f7f8ff]"
                    >
                      {m.phone}
                    </a>
                  </>
                )}
                <br />
                <a
                  href={`mailto:${m.email}`}
                  className="text-[10.5px] text-[#8b94c2] transition hover:text-[#f7f8ff]"
                >
                  {m.email}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
