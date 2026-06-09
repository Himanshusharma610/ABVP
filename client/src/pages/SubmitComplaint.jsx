import ComplaintForm from "../components/student/ComplaintForm";

export default function SubmitComplaint() {
  return (
    <div className="w-full py-12 flex justify-center">
      <div className="w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
            File a Complaint
          </h1>
          <p className="text-gray-600 text-lg">
            We are here to listen. Please provide detailed information about the
            issue you are facing securely.
          </p>
        </div>
        <ComplaintForm />
      </div>
    </div>
  );
}
