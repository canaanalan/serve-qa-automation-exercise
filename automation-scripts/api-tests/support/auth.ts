import { env } from './env';

// The conditional logic here for using either a token or apiKey was 
// becuase in the documentation https://developer.themoviedb.org/docs/authentication-application 
// they mention being able to use both. I thought it would be an intresting feature to allow the user 
// to configure whichever method they preferred, and also allow a fallback to defaults 
// depending on which env var were included 

export const getAuthOptions = (type?: 'token' | 'apiKey') => {
  const log = (method: string) => {
    if (process.env.DEBUG_AUTH === 'true') {
      console.log(`[auth] using ${method}`);
    }
  };

  if (type === 'token') {
    if (!env.apiToken) {
      throw new Error('Invalid auth token provided');
    }
    log('token');
    return {
      headers: {
        Authorization: `Bearer ${env.apiToken}`,
      },
    };
  }

  if (type === 'apiKey') {
    if (!env.apiKey) {
      throw new Error('Invalid api key provided');
    }
    log('apiKey');
    return {
      params: {
        api_key: env.apiKey,
      },
    };
  }

  // fallback
  if (env.apiToken) {
    log('token (default)');
    return {
      headers: {
        Authorization: `Bearer ${env.apiToken}`,
      },
    };
  }

  if (env.apiKey) {
    log('apiKey (default)');
    return {
      params: {
        api_key: env.apiKey,
      },
    };
  }

  throw new Error('No auth configured');
};