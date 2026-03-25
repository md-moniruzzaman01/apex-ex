
import user from '../../../../../assets/user.jpg';
const Profile = ({ text }: { text: string }) => {
    return (
        <div className="bg-white dark:bg-shadeOfGray relative dark:text-white rounded-2xl shadow p-6 flex flex-col sm:flex-row justify-between gap-4 xl:min-h-[40vh]">
            <img
                src={user}
                alt="View Badge User"
                className="h-40 rounded-full mt-4 sm:mt-0"
            />

            <div className='mt-6 ml-4'>
                <h1 className="font-semibold">
                    Welcome back,  <span className='text-blue-600'>{text}</span>
                    <span className="blinking-cursor">|</span>
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Your dashboard is the starting point for everything you’ll need. Follow the guided onboarding to learn the basics, discover key features, and set up your first project. Prefer to learn by doing? Jump straight in — you’ll always find helpful tips along the way.
                </p>
                <button className="text-blue-600 border border-blue-600 px-3 py-1 rounded-md hover:bg-blue-50">
                    View Badges
                </button>
                
            </div>
            <p className=' absolute right-10 bottom-10'>-- Software Team</p>
        </div>
    );
};

export default Profile;