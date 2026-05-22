import { useState } from 'react';
import heroImg from '../assets/hero.png'
import { File } from 'lucide-react'

import Upload from './upload';

function FrontPage() {
	const [fileV1, setFileV1] = useState<File | null>(null);
	const [fileV2, setFileV2] = useState<File | null>(null);

	return (
		<>
			<section id="center">
				<h1>Upload Your Files Below</h1>
				<div className="hero">
					<img src={heroImg} className="base" width="170" height="179" alt="" />
					<File className="upper-file" color="var(--secondary)" />
					<File className="lower-file" color="var(--primary)" />
				</div>
				<div className="upload-container">
					<Upload file={fileV1} title="Reference File" id="1" setFile={setFileV1} />
					<Upload file={fileV2} title="Changed File" id="2" setFile={setFileV2} />
				</div>
			</section>
			<div className="ticks"></div>
			<section id="spacer"></section>
		</>
	)
}

export default FrontPage;
