import AdvancedModal from "../elements/AdvancedModal";

function SingleImageModal({ open, onClose, imageUrl }) {
  if (!imageUrl) return null;

  return (
    <AdvancedModal
      open={open}
      onClose={onClose}
      title="Image"
      size="xl"
      hideFooter={true}
    >
      <div className="flex justify-center max-h-[80vh]">
        <img
          src={imageUrl}
          alt="Image"
          className="h-full w-auto max-w-full rounded-lg object-contain"
        />
      </div>
    </AdvancedModal>
  );
}

export default SingleImageModal;
