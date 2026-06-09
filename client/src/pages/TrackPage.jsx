import TrackComplaint from "../components/student/TrackComplaint";

export default function TrackPage() {
  return (
    <div className="w-full py-12 flex justify-center">
      <div className="w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
            Track Your Status
          </h1>
          <p className="text-gray-600 text-lg">
            Enter your unique Ticket ID to view the real-time status and admin
            updates regarding your complaint.
          </p>
        </div>
        <TrackComplaint />
      </div>
    </div>
  );
}
