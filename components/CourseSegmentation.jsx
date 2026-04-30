const categories = [
  {
    title: 'Program Specific',
    description: 'Certificate, Executive, Post Graduate Certificate',
    image: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/project-management-v2.webp',
  },
  {
    title: 'Industry Specific',
    description: 'IT, Healthcare, Retail, Finance, Education, Manufacturing',
    image: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/digital-transformation-v2.webp',
  },
  {
    title: 'Topic Specific',
    description: 'Machine Learning, Design, Analytics, Cybersecurity, Cloud',
    image: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/data-science-v2.webp',
  },
  {
    title: 'Level Specific',
    description: 'Senior Leadership, Mid-Career Professionals, Freshers',
    image: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/senior-management-v2.webp',
  },
]

export default function CourseSegmentation() {
  return (
    <section id="cat" className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Course{' '}
            <span className="text-blue-600">Segmentation</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Programs tailored by type, industry, topic, and experience level
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="section-card overflow-hidden hover-lift group cursor-pointer"
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 mb-1.5">{cat.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{cat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
