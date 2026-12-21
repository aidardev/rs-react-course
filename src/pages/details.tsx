import { Details } from '@/components/details/details';
import { useDetails } from '@/hooks/use-details';

export function DetailsPage() {
  const { state, handleClose } = useDetails();

  return <Details state={state} onClose={handleClose} />;
}
