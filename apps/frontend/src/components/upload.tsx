import heroImg from '../assets/hero.png'
import { File } from 'lucide-react'

function Upload() {
	return (
		<>
			<section id="center">
				<h1>Upload Your Files Below</h1>
				<div className="hero">
					<img src={heroImg} className="base" width="170" height="179" alt="" />
					<File className="upper-file" color="var(--secondary)" />
					<File className="lower-file" color="var(--primary)"/>
				</div>
				<div className="upload-buttons-container">
					<button
						type="button"
						className="upload-button1"
					>
						Upload (V1)
					</button>
					<button
						type="button"
						className="upload-button2"
					>
						Upload (V2)
					</button>
				</div>
			</section>

			<div className="ticks"></div>
			<section id="spacer"></section>
		</>
	)
}

export default Upload;