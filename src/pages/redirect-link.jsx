import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom';
import useFetch from '../hooks/use-fetch';
import { getLongUrl} from '../db/apiUrls';
import { storeClicks } from '../db/apiClicks';

export const RedirectLink = () => {
  const {id} = useParams();
  const {loading, data, fn} = useFetch(getLongUrl, id);

  const {loading: loadingStats, fn: fnStats}= useFetch(storeClicks, {
   id: data?.id,
   original_url: data?.original_url,
  });

  useEffect(() => {
    fn();
  },[]);

  useEffect(() => {
    if(!loading && data){
      fnStats();
    }
  }, [loading]);

  return (
    <div>Redirect-link</div>
  )
}

export default RedirectLink