import { useState } from 'react';

export default function GameCategories() {
  const [activeCategory, setActiveCategory] = useState(0);

  const categories = [
    { name: 'BNG', icon: 'https://dd8au.com/media/2b4f89b7bd186838fd937.png' },
    { name: 'Slot Casino', icon: 'https://dd8au.com/media/cf782660ba486e16e07cf.png' },
    { name: 'Win Casino', icon: 'https://dd8au.com/media/07701fc0ba4861adb41ea.png' },
    { name: 'Poker', icon: 'https://dd8au.com/media/6da17d39d7786c38b3378.png' },
    { name: 'Live Casino', icon: 'https://dd8au.com/media/508253b66db76068c441a.png' },
    { name: 'Esports', icon: 'https://dd8au.com/media/b7485a39d77869dbdd2b4.png' },
    { name: 'Sports', icon: 'https://dd8au.com/media/293c3781a67869d915b17.png' },
    { name: 'Other', icon: 'https://dd8au.com/media/724f3481a67868808dfae.png' }
  ];

  const gamesByCategory = [
    // BNG Games
    [
      { name: 'Dragon Gold', image: 'https://readdy.ai/api/search-image?query=golden%20dragon%20slot%20game%20icon%20with%20red%20and%20gold%20colors%20featuring%20majestic%20dragon%20design%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-bng-dragon-001&orientation=squarish' },
      { name: 'Victory Slots', image: 'https://readdy.ai/api/search-image?query=victory%20trophy%20slot%20game%20icon%20with%20golden%20crown%20and%20winning%20symbols%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-bng-victory-002&orientation=squarish' },
      { name: 'Lucky Fortune', image: 'https://readdy.ai/api/search-image?query=lucky%20fortune%20slot%20game%20icon%20with%20golden%20coins%20and%20lucky%20symbols%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-bng-fortune-003&orientation=squarish' },
      { name: 'Mega Jackpot', image: 'https://readdy.ai/api/search-image?query=mega%20jackpot%20slot%20game%20icon%20with%20777%20symbols%20and%20golden%20elements%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-bng-jackpot-004&orientation=squarish' },
      { name: 'Wild Safari', image: 'https://readdy.ai/api/search-image?query=wild%20safari%20slot%20game%20icon%20with%20jungle%20animals%20and%20adventure%20theme%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-bng-safari-005&orientation=squarish' },
      { name: 'Ocean Treasure', image: 'https://readdy.ai/api/search-image?query=ocean%20treasure%20slot%20game%20icon%20with%20underwater%20theme%20and%20pearls%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-bng-ocean-006&orientation=squarish' },
      { name: 'Fire Phoenix', image: 'https://readdy.ai/api/search-image?query=fire%20phoenix%20slot%20game%20icon%20with%20flaming%20bird%20and%20red%20orange%20colors%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-bng-phoenix-007&orientation=squarish' },
      { name: 'Golden Temple', image: 'https://readdy.ai/api/search-image?query=golden%20temple%20slot%20game%20icon%20with%20ancient%20asian%20architecture%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-bng-temple-008&orientation=squarish' },
      { name: 'Fruit Mania', image: 'https://readdy.ai/api/search-image?query=fruit%20mania%20slot%20game%20icon%20with%20colorful%20fruits%20and%20classic%20slot%20symbols%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-bng-fruit-009&orientation=squarish' },
      { name: 'Diamond Rush', image: 'https://readdy.ai/api/search-image?query=diamond%20rush%20slot%20game%20icon%20with%20sparkling%20gems%20and%20jewels%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-bng-diamond-010&orientation=squarish' },
      { name: 'Pirate Gold', image: 'https://readdy.ai/api/search-image?query=pirate%20gold%20slot%20game%20icon%20with%20treasure%20chest%20and%20pirate%20theme%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-bng-pirate-011&orientation=squarish' },
      { name: 'Magic Spells', image: 'https://readdy.ai/api/search-image?query=magic%20spells%20slot%20game%20icon%20with%20wizard%20hat%20and%20mystical%20elements%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-bng-magic-012&orientation=squarish' }
    ],
    // Slot Casino Games
    [
      { name: 'Mega Moolah', image: 'https://readdy.ai/api/search-image?query=mega%20moolah%20progressive%20jackpot%20slot%20game%20icon%20with%20african%20safari%20lion%20theme%20and%20golden%20coins%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-slot-moolah-001&orientation=squarish' },
      { name: 'Book of Ra', image: 'https://readdy.ai/api/search-image?query=book%20of%20ra%20ancient%20egypt%20slot%20game%20icon%20with%20golden%20book%20and%20pharaoh%20symbols%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-slot-bookra-002&orientation=squarish' },
      { name: 'Starburst', image: 'https://readdy.ai/api/search-image?query=starburst%20slot%20game%20icon%20with%20colorful%20sparkling%20gems%20and%20cosmic%20stars%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-slot-starburst-003&orientation=squarish' },
      { name: 'Gonzo Quest', image: 'https://readdy.ai/api/search-image?query=gonzo%20quest%20adventure%20slot%20game%20icon%20with%20aztec%20gold%20mask%20and%20jungle%20explorer%20theme%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-slot-gonzo-004&orientation=squarish' },
      { name: 'Wolf Gold', image: 'https://readdy.ai/api/search-image?query=wolf%20gold%20slot%20game%20icon%20with%20howling%20wolf%20and%20full%20moon%20in%20canyon%20landscape%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-slot-wolf-005&orientation=squarish' },
      { name: 'Sweet Bonanza', image: 'https://readdy.ai/api/search-image?query=sweet%20bonanza%20candy%20slot%20game%20icon%20with%20colorful%20lollipops%20and%20sweet%20treats%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-slot-bonanza-006&orientation=squarish' },
      { name: 'Dead or Alive', image: 'https://readdy.ai/api/search-image?query=dead%20or%20alive%20western%20cowboy%20slot%20game%20icon%20with%20sheriff%20badge%20and%20wild%20west%20theme%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-slot-dead-007&orientation=squarish' },
      { name: 'Immortal Romance', image: 'https://readdy.ai/api/search-image?query=immortal%20romance%20vampire%20slot%20game%20icon%20with%20gothic%20castle%20and%20mysterious%20dark%20romance%20theme%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-slot-romance-008&orientation=squarish' },
      { name: 'Thunderstruck II', image: 'https://readdy.ai/api/search-image?query=thunderstruck%20norse%20mythology%20slot%20game%20icon%20with%20thor%20hammer%20and%20lightning%20bolts%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-slot-thunder-009&orientation=squarish' },
      { name: 'Buffalo Blitz', image: 'https://readdy.ai/api/search-image?query=buffalo%20blitz%20wildlife%20slot%20game%20icon%20with%20american%20bison%20and%20prairie%20landscape%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-slot-buffalo-010&orientation=squarish' },
      { name: 'Cleopatra', image: 'https://readdy.ai/api/search-image?query=cleopatra%20egyptian%20queen%20slot%20game%20icon%20with%20golden%20headdress%20and%20ancient%20egypt%20symbols%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-slot-cleo-011&orientation=squarish' },
      { name: 'Rainbow Riches', image: 'https://readdy.ai/api/search-image?query=rainbow%20riches%20irish%20luck%20slot%20game%20icon%20with%20leprechaun%20pot%20of%20gold%20and%20four%20leaf%20clover%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-slot-rainbow-012&orientation=squarish' }
    ],
    // Win Casino Games
    [
      { name: 'Blackjack Pro', image: 'https://readdy.ai/api/search-image?query=blackjack%20professional%20casino%20game%20icon%20with%20playing%20cards%20ace%20and%20king%20on%20elegant%20green%20felt%20table%20simple%20dark%20background&width=200&height=200&seq=dd8au-win-blackjack-001&orientation=squarish' },
      { name: 'Roulette Master', image: 'https://readdy.ai/api/search-image?query=roulette%20wheel%20casino%20game%20icon%20with%20red%20and%20black%20numbers%20and%20golden%20ball%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-win-roulette-002&orientation=squarish' },
      { name: 'Baccarat Elite', image: 'https://readdy.ai/api/search-image?query=baccarat%20luxury%20casino%20game%20icon%20with%20elegant%20cards%20and%20golden%20chips%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-win-baccarat-003&orientation=squarish' },
      { name: 'Craps Champion', image: 'https://readdy.ai/api/search-image?query=craps%20dice%20casino%20game%20icon%20with%20red%20dice%20showing%20lucky%20numbers%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-win-craps-004&orientation=squarish' },
      { name: 'Sic Bo Fortune', image: 'https://readdy.ai/api/search-image?query=sic%20bo%20asian%20dice%20game%20icon%20with%20three%20dice%20and%20chinese%20symbols%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-win-sicbo-005&orientation=squarish' },
      { name: 'Dragon Tiger', image: 'https://readdy.ai/api/search-image?query=dragon%20tiger%20asian%20casino%20game%20icon%20with%20red%20dragon%20and%20white%20tiger%20facing%20each%20other%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-win-dragontiger-006&orientation=squarish' },
      { name: 'Wheel of Fortune', image: 'https://readdy.ai/api/search-image?query=wheel%20of%20fortune%20casino%20game%20icon%20with%20colorful%20spinning%20wheel%20and%20prize%20segments%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-win-wheel-007&orientation=squarish' },
      { name: 'Keno Classic', image: 'https://readdy.ai/api/search-image?query=keno%20lottery%20casino%20game%20icon%20with%20numbered%20balls%20and%20selection%20grid%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-win-keno-008&orientation=squarish' },
      { name: 'Video Poker', image: 'https://readdy.ai/api/search-image?query=video%20poker%20casino%20game%20icon%20with%20royal%20flush%20cards%20on%20digital%20screen%20simple%20dark%20background&width=200&height=200&seq=dd8au-win-videopoker-009&orientation=squarish' },
      { name: 'Caribbean Stud', image: 'https://readdy.ai/api/search-image?query=caribbean%20stud%20poker%20game%20icon%20with%20tropical%20beach%20theme%20and%20poker%20cards%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-win-caribbean-010&orientation=squarish' },
      { name: 'Three Card Poker', image: 'https://readdy.ai/api/search-image?query=three%20card%20poker%20casino%20game%20icon%20with%20three%20playing%20cards%20fanned%20out%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-win-threecard-011&orientation=squarish' },
      { name: 'Casino War', image: 'https://readdy.ai/api/search-image?query=casino%20war%20card%20game%20icon%20with%20battle%20theme%20and%20high%20cards%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-win-war-012&orientation=squarish' }
    ],
    // Poker Games
    [
      { name: 'Texas Holdem', image: 'https://readdy.ai/api/search-image?query=texas%20holdem%20poker%20game%20icon%20with%20two%20hole%20cards%20and%20community%20cards%20on%20green%20felt%20table%20simple%20dark%20background&width=200&height=200&seq=dd8au-poker-holdem-001&orientation=squarish' },
      { name: 'Omaha Poker', image: 'https://readdy.ai/api/search-image?query=omaha%20poker%20game%20icon%20with%20four%20hole%20cards%20and%20poker%20chips%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-poker-omaha-002&orientation=squarish' },
      { name: 'Seven Card Stud', image: 'https://readdy.ai/api/search-image?query=seven%20card%20stud%20poker%20game%20icon%20with%20multiple%20cards%20layout%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-poker-sevenstud-003&orientation=squarish' },
      { name: 'Razz Poker', image: 'https://readdy.ai/api/search-image?query=razz%20lowball%20poker%20game%20icon%20with%20low%20value%20cards%20and%20unique%20layout%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-poker-razz-004&orientation=squarish' },
      { name: 'Five Card Draw', image: 'https://readdy.ai/api/search-image?query=five%20card%20draw%20classic%20poker%20game%20icon%20with%20hand%20of%20five%20cards%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-poker-fivedraw-005&orientation=squarish' },
      { name: 'Pineapple Poker', image: 'https://readdy.ai/api/search-image?query=pineapple%20poker%20game%20icon%20with%20tropical%20pineapple%20theme%20and%20poker%20cards%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-poker-pineapple-006&orientation=squarish' },
      { name: 'Chinese Poker', image: 'https://readdy.ai/api/search-image?query=chinese%20poker%20game%20icon%20with%20asian%20design%20elements%20and%20card%20arrangement%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-poker-chinese-007&orientation=squarish' },
      { name: 'Badugi Poker', image: 'https://readdy.ai/api/search-image?query=badugi%20korean%20poker%20game%20icon%20with%20four%20suited%20cards%20and%20asian%20style%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-poker-badugi-008&orientation=squarish' },
      { name: 'HORSE Poker', image: 'https://readdy.ai/api/search-image?query=horse%20mixed%20poker%20game%20icon%20with%20multiple%20poker%20variant%20symbols%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-poker-horse-009&orientation=squarish' },
      { name: 'Sit and Go', image: 'https://readdy.ai/api/search-image?query=sit%20and%20go%20tournament%20poker%20icon%20with%20tournament%20table%20and%20chips%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-poker-sitgo-010&orientation=squarish' },
      { name: 'Cash Game Pro', image: 'https://readdy.ai/api/search-image?query=cash%20game%20poker%20icon%20with%20stacks%20of%20money%20and%20poker%20chips%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-poker-cashgame-011&orientation=squarish' },
      { name: 'Poker Tournament', image: 'https://readdy.ai/api/search-image?query=poker%20tournament%20championship%20icon%20with%20trophy%20and%20poker%20cards%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-poker-tournament-012&orientation=squarish' }
    ],
    // Live Casino Games
    [
      { name: 'Live Blackjack', image: 'https://readdy.ai/api/search-image?query=live%20blackjack%20dealer%20with%20professional%20female%20croupier%20at%20elegant%20casino%20table%20with%20cards%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-live-blackjack-001&orientation=squarish' },
      { name: 'Live Roulette', image: 'https://readdy.ai/api/search-image?query=live%20roulette%20wheel%20with%20professional%20dealer%20spinning%20in%20luxury%20casino%20studio%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-live-roulette-002&orientation=squarish' },
      { name: 'Live Baccarat', image: 'https://readdy.ai/api/search-image?query=live%20baccarat%20table%20with%20elegant%20dealer%20dealing%20cards%20in%20premium%20casino%20setting%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-live-baccarat-003&orientation=squarish' },
      { name: 'Live Dream Catcher', image: 'https://readdy.ai/api/search-image?query=live%20dream%20catcher%20money%20wheel%20game%20with%20colorful%20spinning%20wheel%20and%20host%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-live-dreamcatcher-004&orientation=squarish' },
      { name: 'Live Monopoly', image: 'https://readdy.ai/api/search-image?query=live%20monopoly%20casino%20game%20with%203d%20board%20and%20game%20show%20host%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-live-monopoly-005&orientation=squarish' },
      { name: 'Live Crazy Time', image: 'https://readdy.ai/api/search-image?query=live%20crazy%20time%20game%20show%20with%20colorful%20wheel%20and%20energetic%20host%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-live-crazytime-006&orientation=squarish' },
      { name: 'Live Mega Ball', image: 'https://readdy.ai/api/search-image?query=live%20mega%20ball%20lottery%20game%20with%20numbered%20balls%20and%20bingo%20cards%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-live-megaball-007&orientation=squarish' },
      { name: 'Live Lightning Roulette', image: 'https://readdy.ai/api/search-image?query=live%20lightning%20roulette%20with%20electric%20effects%20and%20multipliers%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-live-lightning-008&orientation=squarish' },
      { name: 'Live Sic Bo', image: 'https://readdy.ai/api/search-image?query=live%20sic%20bo%20asian%20dice%20game%20with%20dealer%20and%20dice%20shaker%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-live-sicbo-009&orientation=squarish' },
      { name: 'Live Dragon Tiger', image: 'https://readdy.ai/api/search-image?query=live%20dragon%20tiger%20game%20with%20dealer%20and%20dragon%20tiger%20symbols%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-live-dragontiger-010&orientation=squarish' },
      { name: 'Live Poker', image: 'https://readdy.ai/api/search-image?query=live%20poker%20table%20with%20professional%20dealer%20and%20poker%20cards%20in%20casino%20studio%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-live-poker-011&orientation=squarish' },
      { name: 'Live Deal or No Deal', image: 'https://readdy.ai/api/search-image?query=live%20deal%20or%20no%20deal%20game%20show%20with%20briefcases%20and%20host%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-live-deal-012&orientation=squarish' }
    ],
    // Esports Games
    [
      { name: 'CS:GO Betting', image: 'https://readdy.ai/api/search-image?query=counter%20strike%20csgo%20esports%20betting%20icon%20with%20tactical%20shooter%20weapons%20and%20competitive%20gaming%20theme%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-esports-csgo-001&orientation=squarish' },
      { name: 'Dota 2 Matches', image: 'https://readdy.ai/api/search-image?query=dota%202%20esports%20betting%20icon%20with%20moba%20game%20heroes%20and%20tournament%20arena%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-esports-dota2-002&orientation=squarish' },
      { name: 'League of Legends', image: 'https://readdy.ai/api/search-image?query=league%20of%20legends%20esports%20betting%20icon%20with%20lol%20champions%20and%20summoner%20rift%20map%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-esports-lol-003&orientation=squarish' },
      { name: 'Valorant Pro', image: 'https://readdy.ai/api/search-image?query=valorant%20esports%20betting%20icon%20with%20tactical%20fps%20agents%20and%20competitive%20scene%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-esports-valorant-004&orientation=squarish' },
      { name: 'Overwatch League', image: 'https://readdy.ai/api/search-image?query=overwatch%20esports%20betting%20icon%20with%20hero%20characters%20and%20team%20battle%20scene%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-esports-overwatch-005&orientation=squarish' },
      { name: 'Rocket League', image: 'https://readdy.ai/api/search-image?query=rocket%20league%20esports%20betting%20icon%20with%20car%20soccer%20and%20aerial%20goals%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-esports-rocket-006&orientation=squarish' },
      { name: 'Rainbow Six Siege', image: 'https://readdy.ai/api/search-image?query=rainbow%20six%20siege%20esports%20betting%20icon%20with%20tactical%20operators%20and%20breach%20scene%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-esports-r6-007&orientation=squarish' },
      { name: 'StarCraft II', image: 'https://readdy.ai/api/search-image?query=starcraft%202%20esports%20betting%20icon%20with%20rts%20strategy%20units%20and%20space%20battle%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-esports-starcraft-008&orientation=squarish' },
      { name: 'FIFA Esports', image: 'https://readdy.ai/api/search-image?query=fifa%20esports%20betting%20icon%20with%20virtual%20soccer%20players%20and%20stadium%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-esports-fifa-009&orientation=squarish' },
      { name: 'Call of Duty', image: 'https://readdy.ai/api/search-image?query=call%20of%20duty%20esports%20betting%20icon%20with%20modern%20warfare%20soldiers%20and%20competitive%20fps%20action%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-esports-cod-010&orientation=squarish' },
      { name: 'Mobile Legends', image: 'https://readdy.ai/api/search-image?query=mobile%20legends%20esports%20betting%20icon%20with%20moba%20heroes%20and%20mobile%20gaming%20tournament%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-esports-mlbb-011&orientation=squarish' },
      { name: 'Arena of Valor', image: 'https://readdy.ai/api/search-image?query=arena%20of%20valor%20esports%20betting%20icon%20with%20moba%20characters%20and%20competitive%20mobile%20gaming%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-esports-aov-012&orientation=squarish' }
    ],
    // Sports Games
    [
      { name: 'Football Betting', image: 'https://readdy.ai/api/search-image?query=football%20soccer%20betting%20icon%20with%20soccer%20ball%20and%20goal%20net%20on%20stadium%20grass%20simple%20dark%20background&width=200&height=200&seq=dd8au-sports-football-001&orientation=squarish' },
      { name: 'Basketball Odds', image: 'https://readdy.ai/api/search-image?query=basketball%20betting%20icon%20with%20orange%20basketball%20and%20hoop%20on%20court%20simple%20dark%20background&width=200&height=200&seq=dd8au-sports-basketball-002&orientation=squarish' },
      { name: 'Tennis Matches', image: 'https://readdy.ai/api/search-image?query=tennis%20betting%20icon%20with%20tennis%20ball%20and%20racket%20on%20clay%20court%20simple%20dark%20background&width=200&height=200&seq=dd8au-sports-tennis-003&orientation=squarish' },
      { name: 'Cricket Live', image: 'https://readdy.ai/api/search-image?query=cricket%20betting%20icon%20with%20cricket%20bat%20ball%20and%20stumps%20on%20pitch%20simple%20dark%20background&width=200&height=200&seq=dd8au-sports-cricket-004&orientation=squarish' },
      { name: 'Baseball Bets', image: 'https://readdy.ai/api/search-image?query=baseball%20betting%20icon%20with%20baseball%20bat%20ball%20and%20glove%20on%20diamond%20field%20simple%20dark%20background&width=200&height=200&seq=dd8au-sports-baseball-005&orientation=squarish' },
      { name: 'Rugby Union', image: 'https://readdy.ai/api/search-image?query=rugby%20betting%20icon%20with%20rugby%20ball%20and%20goal%20posts%20on%20field%20simple%20dark%20background&width=200&height=200&seq=dd8au-sports-rugby-006&orientation=squarish' },
      { name: 'Ice Hockey', image: 'https://readdy.ai/api/search-image?query=ice%20hockey%20betting%20icon%20with%20hockey%20puck%20stick%20and%20goal%20on%20ice%20rink%20simple%20dark%20background&width=200&height=200&seq=dd8au-sports-hockey-007&orientation=squarish' },
      { name: 'Boxing Fights', image: 'https://readdy.ai/api/search-image?query=boxing%20betting%20icon%20with%20red%20boxing%20gloves%20and%20championship%20belt%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-sports-boxing-008&orientation=squarish' },
      { name: 'MMA Events', image: 'https://readdy.ai/api/search-image?query=mma%20betting%20icon%20with%20octagon%20cage%20and%20fighting%20gloves%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-sports-mma-009&orientation=squarish' },
      { name: 'Golf Tournaments', image: 'https://readdy.ai/api/search-image?query=golf%20betting%20icon%20with%20golf%20ball%20club%20and%20flag%20on%20green%20course%20simple%20dark%20background&width=200&height=200&seq=dd8au-sports-golf-010&orientation=squarish' },
      { name: 'Formula 1', image: 'https://readdy.ai/api/search-image?query=formula%201%20betting%20icon%20with%20racing%20car%20and%20checkered%20flag%20on%20track%20simple%20dark%20background&width=200&height=200&seq=dd8au-sports-f1-011&orientation=squarish' },
      { name: 'Horse Racing', image: 'https://readdy.ai/api/search-image?query=horse%20racing%20betting%20icon%20with%20racing%20horse%20and%20jockey%20on%20track%20simple%20dark%20background&width=200&height=200&seq=dd8au-sports-horse-012&orientation=squarish' }
    ],
    // Other Games
    [
      { name: 'Fishing Game', image: 'https://readdy.ai/api/search-image?query=fishing%20arcade%20game%20icon%20with%20colorful%20fish%20and%20ocean%20scene%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-other-fishing-001&orientation=squarish' },
      { name: 'Crash Game', image: 'https://readdy.ai/api/search-image?query=crash%20multiplier%20game%20icon%20with%20rocket%20launching%20and%20graph%20chart%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-other-crash-002&orientation=squarish' },
      { name: 'Mines Sweeper', image: 'https://readdy.ai/api/search-image?query=mines%20game%20icon%20with%20grid%20of%20tiles%20and%20bomb%20symbols%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-other-mines-003&orientation=squarish' },
      { name: 'Plinko Drop', image: 'https://readdy.ai/api/search-image?query=plinko%20game%20icon%20with%20ball%20dropping%20through%20pegs%20and%20prize%20slots%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-other-plinko-004&orientation=squarish' },
      { name: 'Dice Roll', image: 'https://readdy.ai/api/search-image?query=dice%20game%20icon%20with%20rolling%20dice%20and%20number%20prediction%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-other-dice-005&orientation=squarish' },
      { name: 'Aviator', image: 'https://readdy.ai/api/search-image?query=aviator%20game%20icon%20with%20airplane%20flying%20and%20multiplier%20increasing%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-other-aviator-006&orientation=squarish' },
      { name: 'Limbo Game', image: 'https://readdy.ai/api/search-image?query=limbo%20multiplier%20game%20icon%20with%20target%20number%20and%20betting%20interface%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-other-limbo-007&orientation=squarish' },
      { name: 'Tower Game', image: 'https://readdy.ai/api/search-image?query=tower%20climbing%20game%20icon%20with%20levels%20and%20risk%20reward%20system%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-other-tower-008&orientation=squarish' },
      { name: 'Wheel Spin', image: 'https://readdy.ai/api/search-image?query=wheel%20of%20fortune%20spin%20game%20icon%20with%20colorful%20segments%20and%20pointer%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-other-wheel-009&orientation=squarish' },
      { name: 'Coin Flip', image: 'https://readdy.ai/api/search-image?query=coin%20flip%20game%20icon%20with%20gold%20coin%20spinning%20heads%20or%20tails%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-other-coinflip-010&orientation=squarish' },
      { name: 'Hi-Lo Cards', image: 'https://readdy.ai/api/search-image?query=hi%20lo%20card%20game%20icon%20with%20playing%20cards%20and%20higher%20lower%20prediction%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-other-hilo-011&orientation=squarish' },
      { name: 'Scratch Cards', image: 'https://readdy.ai/api/search-image?query=scratch%20card%20game%20icon%20with%20lottery%20ticket%20being%20scratched%20revealing%20prizes%20on%20simple%20dark%20background&width=200&height=200&seq=dd8au-other-scratch-012&orientation=squarish' }
    ]
  ];

  return (
    <section id="live-casino" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-500">Game Categories</span>
          </h2>
          <p className="text-lg text-gray-600">
            Choose from thousands of exciting games across multiple categories
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(index)}
              className={`flex flex-col items-center space-y-2 px-6 py-4 rounded-xl transition-all duration-300 cursor-pointer whitespace-nowrap ${
                activeCategory === index
                  ? 'bg-gradient-to-br from-cyan-400 to-cyan-500 shadow-lg shadow-cyan-400/30'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              <div className="w-10 h-10 flex items-center justify-center">
                <img src={category.icon} alt={category.name} className="w-full h-full object-contain" />
              </div>
              <span className={`text-sm font-semibold ${
                activeCategory === index ? 'text-slate-900' : 'text-gray-700'
              }`}>
                {category.name}
              </span>
            </button>
          ))}
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {gamesByCategory[activeCategory].map((game, index) => (
            <a 
              key={index}
              href="https://t.ly/vfx0T"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-cyan-400/30 cursor-pointer block"
            >
              <div className="relative aspect-square overflow-hidden">
                <img 
                  src={game.image}
                  alt={game.name}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-6 py-2.5 bg-cyan-400 text-slate-900 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 whitespace-nowrap">
                    PLAY
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold text-gray-900 text-center">{game.name}</h3>
              </div>
            </a>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <a 
            href="https://t.ly/vfx0T"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-900 rounded-full font-bold text-lg hover:shadow-xl hover:shadow-cyan-400/30 transition-all duration-300 whitespace-nowrap cursor-pointer"
          >
            View All 7000+ Games
          </a>
        </div>
      </div>
    </section>
  );
}
