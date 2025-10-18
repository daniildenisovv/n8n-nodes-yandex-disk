import {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class YandexDiskApi implements ICredentialType {
	name = 'yandexDiskApi';
	displayName = 'Yandex Disk API';
	documentationUrl = 'https://yandex.com/dev/disk/api/reference/';
	properties: INodeProperties[] = [
		{
			displayName: 'OAuth Token',
			name: 'oauthToken',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
			required: true,
			description:
				'The OAuth token for Yandex Disk API. Get it from <a href="https://yandex.com/dev/disk/poligon/" target="_blank">Yandex OAuth</a>.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=OAuth {{$credentials.oauthToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://cloud-api.yandex.net',
			url: '/v1/disk/',
		},
	};
}
