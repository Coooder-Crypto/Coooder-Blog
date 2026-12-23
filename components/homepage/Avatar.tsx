import LayeredAvatar from '@/components/ui/LayeredAvatar';

const Avatar = () => {
  return (
    <div className="max-h-[430px] overflow-hidden rounded-md">
      <LayeredAvatar alt="Portrait of Coooder" size={430} />
    </div>
  );
};

export default Avatar;
