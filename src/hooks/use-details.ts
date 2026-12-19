import { useLocation, useNavigate, useParams } from 'react-router';
import { useCharacter } from './use-character';

export function useDetails() {
  const navigate = useNavigate();
  const { search } = useLocation();
  const { id } = useParams();

  const state = useCharacter(id);

  function handleClose() {
    navigate({ pathname: '/', search });
  }

  return {
    state,
    handleClose,
  };
}
