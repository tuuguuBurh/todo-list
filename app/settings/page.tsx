const SettingsPage = () => {
	return (
		<div>
			<p>Settings page</p>
			<section className="bg-gray-200 p-2 rounded-md border border-black mt-2">
				<h2>API холболт</h2>
				<p className="settings-section__hint">
					Энэ апп нь <code>http://localhost:3001</code> хаягаар ажиллаж буй
					json-server mock API-тай холбогддог. Серверийг{" "}
					<code>npm run server</code> командаар эхлүүлнэ үү.
				</p>
			</section>
		</div>
	);
};
export default SettingsPage;
