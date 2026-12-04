import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { SOCIAL } from '@/config/contactInfo';
import TypeWriter from '@/components/home/TypeWriter';

export const metadata: Metadata = {
	title: 'Under maintenance',
};

// Mismos colores que los enlaces de la página de contacto
const LINKS = [
	{
		name: 'Github',
		href: SOCIAL.github,
		icon: '/icons/Github.svg',
		rgb: '0,0,0',
		textClass: '',
		iconFilter: undefined,
	},
	{
		name: 'Linkedin',
		href: SOCIAL.linkedin,
		icon: '/icons/Linkedin.svg',
		rgb: '0,0,255',
		textClass: 'text-blue-400',
		iconFilter:
			'invert(59%) sepia(78%) saturate(1022%) hue-rotate(187deg) brightness(95%) contrast(108%)',
	},
	{
		name: 'Gmail',
		href: `mailto:${SOCIAL.gmail}`,
		icon: '/icons/Mail.svg',
		rgb: '255,0,0',
		textClass: 'text-red-400',
		iconFilter:
			'invert(66%) sepia(16%) saturate(5848%) hue-rotate(316deg) brightness(100%) contrast(93%)',
	},
];

function MaintenancePage() {
	return (
		<div className="row-span-3 min-h-screen max-md:min-h-svh w-full px-8 flex flex-col justify-center items-center text-center gap-6">
			<Image src={'/Logo.svg'} alt="Logo Image" width={160} height={160} />
			<div className="w-78 max-md:w-60 text-left">
				<TypeWriter />
			</div>
			<h1 className="text-3xl md:text-4xl font-bold">Under maintenance</h1>
			<p className="max-w-md text-gray-600">
				I&apos;m working on some improvements to my portfolio. It will
				be back soon! In the meantime, you can find me here:
			</p>
			<div className="flex gap-6 mt-2">
				{LINKS.map((link) => (
					<a
						key={link.name}
						href={link.href}
						target="_blank"
						rel="noopener noreferrer"
						className="flex flex-col items-center gap-2 group"
					>
						<span
							className="relative h-14 w-14 p-2 border rounded-sm transition-all duration-200 group-hover:-translate-y-1"
							style={{
								backgroundColor: `rgba(${link.rgb},0.08)`,
								borderColor: `rgba(${link.rgb},0.1)`,
								boxShadow: `0 0 10px 5px rgba(${link.rgb},0.08)`,
							}}
						>
							<span className="relative block h-full w-full">
								<Image
									src={link.icon}
									alt={link.name}
									fill
									style={{ filter: link.iconFilter }}
								/>
							</span>
						</span>
						<span className={`text-sm ${link.textClass}`}>
							{link.name}
						</span>
					</a>
				))}
			</div>
		</div>
	);
}

export default MaintenancePage;
