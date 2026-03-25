import { useEffect, useState } from 'react';
//intarnal
import Profile from './partials/profile';
import NewFeatureContainer from './partials/whatsNew';
import Card from '@components/Card';
import Button from '@components/Button';

const WelcomeDashboard = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);
  const typingSpeed = 150;
  const fullText = 'Jakir Hossain';

  useEffect(() => {
    const handleTyping = () => {
      if (isDeleting) {
        // Deleting characters
        setText(prev => fullText.substring(0, prev.length - 1));
      } else {
        // Adding characters
        setText(prev => fullText.substring(0, prev.length + 1));
      }

      if (!isDeleting && text === fullText) {
        // Pause before deleting
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && text === '') {
        // Restart typing
        setIsDeleting(false);
        setIndex(index + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);

    return () => clearTimeout(timer); // Cleanup
  }, [text, isDeleting]);

  return (


    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      {/* Row 1 */}
      <div className="xl:col-span-2">
        <Profile text={text} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Card title="🧑‍💼 Active Users"  >
          <div className=' space-y-4'>
            <h2 className="text-2xl font-bold mt-2">48</h2>
            <p className="text-xs opacity-80 text-blue-600">+8% this week</p>
          </div>
        </Card>
        <Card title="🏭 Warehouses"  >
          <div className=' space-y-4'>
            <h2 className="text-2xl font-bold mt-2">1,245</h2>
            <p className="text-xs opacity-80 text-blue-600">+8% this week</p>
          </div>
        </Card>
        <Card title="login logs" className='!min-w-full' >
          <ul>
            <li> 🕒 [10:24 AM] IP : 195335.26653.553</li>
            <li> ✅ [09:12 AM] IP : 195335.26653.553</li>
          </ul>
        </Card>

      </div>

      {/* Row 2 */}
      <div className="xl:col-span-2">
        <NewFeatureContainer />
      </div>
      <Card title="Notifications" className='!min-w-full relative h-[500px]' >
        <ul className="border-l-2 border-blue-500 pl-4">
          <li> 🕒 [10:24 AM] New customer added: Dell Tech</li>
          <li> 🔔 [09:12 AM] System maintenance on Oct 10, 1AM</li>
          <li> 🔔 [10:12 AM] Inventory threshold reached in HPE Warehouse</li>
          <li> 🔔 [05:12 AM] Shipment #HPE-1036 moved to Warehouse</li>
        </ul>
        <Button className='absolute right-2 bottom-0  text-blue-600'>Mark all as read</Button>
      </Card>

    </div>

  );
};

export default WelcomeDashboard;