import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import OrganizationCreate from '@/components/auth/create-organization';
import { PageMeta } from '@/components/page-meta';

export const OrganizationListPage = () => {
  const navigate = useNavigate();

  useEffect(() => {

  }, [navigate]);

  return (
    <>
      <PageMeta title="Select or create organization" />

      <OrganizationCreate />
    </>
  );
};
