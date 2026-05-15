import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import heroImg from '../assets/hero.png'

function Upload() {
	return (
		<>
			<section id="center">
				<h1>Get started</h1>
				<div className="hero">
					<img src={heroImg} className="base" width="170" height="179" alt="" />
					<img src={reactLogo} className="framework" alt="React logo" />
					<img src={viteLogo} className="vite" alt="Vite logo" />
				</div>
				<div className="upload-buttons-container">
					<button
						type="button"
						className="upload-buttons"
					>
						Upload (V1)
					</button>
					<button
						type="button"
						className="upload-buttons"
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