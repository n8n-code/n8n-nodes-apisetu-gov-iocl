import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovIoclApi implements ICredentialType {
        name = 'N8nDevApisetuGovIoclApi';

        displayName = 'Apisetu Gov Iocl API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovIocl/apisetu-gov-iocl.svg', dark: 'file:../nodes/ApisetuGovIocl/apisetu-gov-iocl.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/iocl/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/iocl/v3',
                        description: 'The base URL of your Apisetu Gov Iocl API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
