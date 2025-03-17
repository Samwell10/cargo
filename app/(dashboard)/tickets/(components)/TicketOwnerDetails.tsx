import { FileText, Mail, Phone, Video } from "lucide-react";

export function TicketOwnerDetails({
  name,
  company,
  languagePreference,
  preferredContactInfo,
  document,
}: {
  name: string;
  company: string;
  languagePreference: string;
  preferredContactInfo: string;
  document: File | undefined;
}) {
  return (
    <div className='bg-white dark:bg-[#111] text-black dark:text-white p-4 rounded-[24px] border border-[#F1F1F1] dark:border-gray-700'>
      <div className='flex items-center gap-4 mb-4'>
        {/* User Avatar */}
        <div className='w-10 h-10 flex items-center justify-center bg-gray-400 dark:bg-gray-700 text-white rounded-full text-sm font-semibold'>
          {name?.charAt(0).toUpperCase()}
        </div>
        <h2 className='text-lg font-semibold'>{name}</h2>
        <div className='flex gap-2 ml-auto'>
          <Phone className='w-5 h-5 text-gray-500 dark:text-gray-400' />
          <Mail className='w-5 h-5 text-gray-500 dark:text-gray-400' />
          <Video className='w-5 h-5 text-gray-500 dark:text-gray-400' />
        </div>
      </div>

      {/* Info Grid */}
      <div className='grid grid-cols-2 gap-4'>
        <div>
          <p className='text-sm text-gray-500 dark:text-gray-400'>
            Language Preference
          </p>
          <p className='text-black dark:text-white font-medium'>
            {languagePreference}
          </p>
        </div>
        <div>
          <p className='text-sm text-gray-500 dark:text-gray-400'>Company</p>
          <p className='text-black dark:text-white font-medium'>{company}</p>
        </div>
        <div>
          <p className='text-sm text-gray-500 dark:text-gray-400'>
            Preferred Contact Info
          </p>
          <p className='text-black dark:text-white font-medium'>
            {preferredContactInfo}
          </p>
        </div>
        <div>
          <p className='text-sm text-gray-500 dark:text-gray-400'>Document</p>
          <div className='flex items-center gap-2 bg-gray-200 dark:bg-gray-800 px-3 py-1 rounded-lg w-fit'>
            <FileText className='w-4 h-4 text-gray-600 dark:text-gray-300' />
            <span className='text-black dark:text-white text-sm'>
              {document?.name}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
