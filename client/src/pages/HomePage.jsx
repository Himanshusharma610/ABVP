import { Link } from "react-router-dom";
import {
  HiOutlineDocumentAdd,
  HiOutlineSearch,
  HiOutlineUserGroup,
  HiOutlineLightningBolt,
  HiOutlineShieldCheck,
  HiOutlineArrowRight,
} from "react-icons/hi";

export default function HomePage() {
  const features = [
    {
      title: "Student Welfare First",
      description: "Dedicated entirely to the well-being and rights of Amity University students.",
      icon: HiOutlineUserGroup,
    },
    {
      title: "Rapid Escalation",
      description: "Our unit ensures your genuine grievances are fast-tracked for administrative review.",
      icon: HiOutlineLightningBolt,
    },
    {
      title: "Complete Confidentiality",
      description: "Submit sensitive issues anonymously without exposing your identity.",
      icon: HiOutlineShieldCheck,
    },
    {
      title: "Real-time Tracking",
      description: "Monitor the exact status and admin responses of your grievance using your Ticket ID.",
      icon: HiOutlineSearch,
    },
  ];

  return (
    <div className="w-full bg-white overflow-hidden">
      {/* Top Announcement Bar */}
      <div className="w-full bg-orange-600 text-white text-center py-2.5 px-4 text-sm font-medium tracking-wide shadow-sm">
        Welcome to the Official ABVP Amity University Student Helpdesk
      </div>

      {/* Hero Section */}
      <section className="w-full pt-20 pb-32 lg:pt-28 lg:pb-36 border-b border-gray-100 bg-gray-50/50 flex flex-col items-center">
        <div className="w-full max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100/80 text-orange-800 text-sm font-semibold mb-10 border border-orange-200">
            <span className="w-2 h-2 rounded-full bg-orange-600 animate-pulse"></span>
            Student Welfare Initiative
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-gray-900 tracking-tight mb-8 leading-[1.15]">
            <span className="text-orange-600 block mb-3">ABVP Amity University</span>
            Student Helpdesk
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-3xl leading-relaxed">
            We are here to listen, support, and advocate for student rights and campus development. 
            Report your issues securely, and let our dedicated karyakartas ensure they are resolved.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-4 w-full">
            <Link
              to="/submit"
              className="w-full sm:w-auto px-8 py-4 rounded-lg bg-orange-600 text-white font-bold text-lg hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
            >
              <HiOutlineDocumentAdd className="w-6 h-6" />
              File a Complaint
            </Link>
            <Link
              to="/track"
              className="w-full sm:w-auto px-8 py-4 rounded-lg bg-white border border-gray-300 text-gray-800 font-bold text-lg hover:bg-gray-50 hover:border-orange-400 hover:text-orange-600 transition-colors flex items-center justify-center gap-2 shadow-sm hover:shadow"
            >
              <HiOutlineSearch className="w-6 h-6" />
              Track Status
            </Link>
          </div>
        </div>
      </section>

      {/* About ABVP Section */}
      <section className="w-full py-32 bg-white flex flex-col items-center">
        <div className="w-full max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <div className="w-full bg-gradient-to-b from-orange-50 to-white border border-orange-100 rounded-[2.5rem] p-10 md:p-16 shadow-sm flex flex-col items-center text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8">ज्ञान, शील, एकता</h2>
            <p className="text-xl text-gray-700 leading-relaxed font-medium max-w-3xl">
              The <span className="font-bold text-orange-700">Akhil Bharatiya Vidyarthi Parishad (ABVP)</span> is India's largest student organization, committed to nation-building and student welfare. The Amity University unit has launched this portal to systematically address student issues related to academics, hostels, infrastructure, and overall campus life. Your problem is our priority.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-32 bg-gray-50 border-t border-gray-100 flex flex-col items-center">
        <div className="w-full max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <div className="text-center mb-20 flex flex-col items-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">How We Help You</h2>
            <p className="text-xl text-gray-600 max-w-2xl">
              Submit your grievances securely. Our volunteers review and escalate them directly to the university administration for rapid redressal.
            </p>
          </div>

          <div className="w-full flex flex-wrap justify-center gap-8 md:gap-10">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc(25%-1.875rem)] bg-white p-10 rounded-[1.5rem] border border-gray-100 shadow-sm flex flex-col items-center text-center h-full min-h-[280px]"
              >
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-orange-50 flex items-center justify-center mb-8 border border-orange-100">
                  <feature.icon className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-base flex-grow">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Bottom Call to Action */}
      <section className="w-full py-32 bg-white flex flex-col items-center">
        <div className="w-full max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <div className="w-full bg-gray-900 rounded-[2.5rem] p-12 md:p-20 shadow-2xl border border-gray-800 flex flex-col items-center text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Facing an Issue on Campus?</h2>
            <p className="text-gray-400 mb-10 text-xl max-w-2xl">
              Don't hesitate. ABVP Amity is here to stand with you. Let us help you resolve your problems efficiently and confidentially.
            </p>
            <Link
              to="/submit"
              className="inline-flex items-center gap-3 px-10 py-5 rounded-xl bg-orange-500 text-white font-bold hover:bg-orange-600 transition-colors text-xl shadow-lg"
            >
              Report Your Problem Now
              <HiOutlineArrowRight className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
