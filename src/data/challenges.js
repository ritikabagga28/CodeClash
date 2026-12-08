// ============================================================================
// Static challenge data for the prototype.
// Every challenge is a full, runnable Java program: it reads input from
// stdin and prints the answer to stdout. That's what lets the CodeEditor
// send it to a real online compiler and compare real output — no fake
// "simulated" pass/fail here.
//
// In Evaluation 2 this file becomes a database table; the shape is kept
// deliberately flat and serializable so that swap is mostly plumbing.
// ============================================================================

export const LEVELS = [
  { level: 1, name: "Beginner", xpRequired: 0 },
  { level: 2, name: "Explorer", xpRequired: 150 },
  { level: 3, name: "Problem Solver", xpRequired: 400 },
  { level: 4, name: "Code Master", xpRequired: 700 },
  { level: 5, name: "Algorithm Hero", xpRequired: 1000 },
];

export const DIFFICULTIES = ["Easy", "Medium", "Hard"];

export const CHALLENGES = [
  {
    id: 1,
    title: "Sum of Two Numbers",
    slug: "sum-of-two-numbers",
    level: 1,
    difficulty: "Easy",
    category: "Basics",
    xp: 50,
    points: 100,
    description:
      "Read two integers and print their sum. A warm-up to get your Java syntax fingers moving.",
    inputFormat: "One line containing two integers separated by a space.",
    outputFormat: "A single integer: the sum.",
    constraints: ["-10^6 <= a, b <= 10^6"],
    examples: [{ input: "3 5", output: "8" }],
    starterCode: `import java.util.Scanner;

public class Main {

    public static int sumOfTwo(int a, int b) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int a = scanner.nextInt();
        int b = scanner.nextInt();
        System.out.println(sumOfTwo(a, b));
    }
}
`,
    testCases: [
      { input: "3 5", expected: "8" },
      { input: "10 20", expected: "30" },
      { input: "-4 4", expected: "0" },
      { input: "0 0", expected: "0" },
      { input: "1000000 -1000000", expected: "0" },
      { input: "-500000 -500000", expected: "-1000000" },
      { input: "999999 1", expected: "1000000" },
      { input: "-1000000 1000000", expected: "0" },
      { input: "1000000 1000000", expected: "2000000" },
      { input: "-1000000 -1000000", expected: "-2000000" },
      { input: "-341707 -650180", expected: "-991887" },
      { input: "-265817 576260", expected: "310443" },
      { input: "-634516 -40728", expected: "-675244" },
      { input: "206005 -355566", expected: "-149561" },
      { input: "-374763 246954", expected: "-127809" },
      { input: "-475258 349845", expected: "-125413" },
      { input: "-638299 -417227", expected: "-1055526" },
      { input: "-544131 371860", expected: "-172271" },
      { input: "953409 -443478", expected: "509931" },
      { input: "951397 -486855", expected: "464542" },
      { input: "880216 971538", expected: "1851754" },
      { input: "-884234 -783866", expected: "-1668100" },
      { input: "14621 753342", expected: "767963" },
      { input: "-156121 -992275", expected: "-1148396" },
      { input: "-990481 -26409", expected: "-1016890" },
      { input: "154937 -713977", expected: "-559040" },
      { input: "932287 160290", expected: "1092577" },
      { input: "-548333 -696627", expected: "-1244960" },
      { input: "432140 -505420", expected: "-73280" },
      { input: "-461298 855967", expected: "394669" },
      { input: "81383 901893", expected: "983276" },
      { input: "-451766 -272822", expected: "-724588" },
      { input: "451885 178074", expected: "629959" },
      { input: "491540 -479520", expected: "12020" },
      { input: "-636463 -123991", expected: "-760454" },
      { input: "592538 152565", expected: "745103" },
      { input: "-894493 565942", expected: "-328551" },
      { input: "494847 805250", expected: "1300097" },
      { input: "-25655 -604576", expected: "-630231" },
      { input: "910782 -458256", expected: "452526" },
      { input: "-627142 530607", expected: "-96535" },
      { input: "-644650 -934113", expected: "-1578763" },
      { input: "-529293 453964", expected: "-75329" },
      { input: "673875 -19733", expected: "654142" },
      { input: "263031 732793", expected: "995824" },
      { input: "860815 -50076", expected: "810739" },
      { input: "-897843 183102", expected: "-714741" },
      { input: "-54928 741502", expected: "686574" },
      { input: "-213058 -358750", expected: "-571808" },
      { input: "-201704 -317232", expected: "-518936" },
      { input: "-936386 173985", expected: "-762401" },
      { input: "-916096 -246244", expected: "-1162340" },
      { input: "80692 496429", expected: "577121" },
      { input: "419568 575280", expected: "994848" },
      { input: "878921 -520453", expected: "358468" },
      { input: "8233 -903939", expected: "-895706" },
      { input: "-349844 -723922", expected: "-1073766" },
      { input: "-702727 -323748", expected: "-1026475" },
      { input: "-66737 32916", expected: "-33821" },
      { input: "194770 548168", expected: "742938" },
      { input: "938668 -189959", expected: "748709" },
      { input: "689247 -562784", expected: "126463" },
      { input: "575528 456227", expected: "1031755" },
      { input: "-753637 -977200", expected: "-1730837" },
      { input: "938172 57347", expected: "995519" },
      { input: "635134 -87618", expected: "547516" },
      { input: "935580 -675447", expected: "260133" },
      { input: "492147 449853", expected: "942000" },
      { input: "-954313 289720", expected: "-664593" },
      { input: "858574 -776714", expected: "81860" },
      { input: "-536807 614838", expected: "78031" },
      { input: "817889 -517896", expected: "299993" },
      { input: "-633242 627708", expected: "-5534" },
      { input: "55561 166188", expected: "221749" },
      { input: "962937 71856", expected: "1034793" },
      { input: "-2252 529496", expected: "527244" },
      { input: "728280 -264805", expected: "463475" },
      { input: "428826 227316", expected: "656142" },
      { input: "-966438 -982394", expected: "-1948832" },
      { input: "647040 -159836", expected: "487204" },
      { input: "392975 -973058", expected: "-580083" },
      { input: "333141 372358", expected: "705499" },
      { input: "525148 -182446", expected: "342702" },
      { input: "-870489 648064", expected: "-222425" },
      { input: "691417 -947761", expected: "-256344" },
      { input: "774965 -508789", expected: "266176" },
      { input: "-854009 -783149", expected: "-1637158" },
      { input: "-45602 966750", expected: "921148" },
      { input: "767942 603461", expected: "1371403" },
      { input: "-288694 -757056", expected: "-1045750" },
      { input: "-764836 277408", expected: "-487428" },
      { input: "963742 -868234", expected: "95508" },
      { input: "-942361 555867", expected: "-386494" },
      { input: "-512369 -411443", expected: "-923812" },
      { input: "-450901 -96181", expected: "-547082" },
      { input: "-980011 855810", expected: "-124201" },
      { input: "847972 -629153", expected: "218819" },
      { input: "-987214 -885665", expected: "-1872879" },
      { input: "-670307 -705124", expected: "-1375431" },
      { input: "-936160 72065", expected: "-864095" },
    ],
  },
  {
    id: 2,
    title: "Reverse a String",
    slug: "reverse-a-string",
    level: 1,
    difficulty: "Easy",
    category: "Strings",
    xp: 50,
    points: 100,
    description:
      "Given a string, reverse it and print the reversed result.",
    inputFormat: "One line containing a lowercase string.",
    outputFormat: "The reversed string.",
    constraints: ["1 <= str.length <= 1000"],
    examples: [{ input: "hello", output: "olleh" }],
    starterCode: `import java.util.Scanner;

public class Main {

    public static String reverseString(String str) {
        // Write your code here

        return "";
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String input = scanner.nextLine();
        System.out.println(reverseString(input));
    }
}
`,
    testCases: [
      { input: "hello", expected: "olleh" },
      { input: "code", expected: "edoc" },
      { input: "react", expected: "tcaer" },
      { input: "a", expected: "a" },
      { input: "aa", expected: "aa" },
      { input: "programming", expected: "gnimmargorp" },
      { input: "z", expected: "z" },
      { input: "abcdefghij", expected: "jihgfedcba" },
      { input: "jclfejryurnwtbptkqaechxqfztyrgbfxojzfgbtwzxurctgruscelycmcgoxdajvyfjngxultpkhmam", expected: "mamhkptluxgnjfyvjadxogcmcylecsurgtcruxzwtbgfzjoxfbgrytzfqxhceaqktpbtwnruyrjeflcj" },
      { input: "jmgvzfrftakobpxiazdx", expected: "xdzaixpbokatfrfzvgmj" },
      { input: "bwjfgkospyxefvmxpsxko", expected: "okxspxmvfexypsokgfjwb" },
      { input: "nuerivecfrfgsfzbuyoljzrjbbhwzeehptdvbexdusqhuivkesskiywifujdpbuudtbyrmtvkqlnlczcjytffnedoggdumdelhkvyhhugxmktaqxiluizjvmepwbukfucz", expected: "zcufkubwpemvjziulixqatkmxguhhyvkhledmudggodenfftyjczclnlqkvtmrybtduubpdjufiwyikssekviuhqsudxebvdtpheezwhbbjrzjloyubzfsgfrfcevireun" },
      { input: "frfrkgrhusielhuxutxvkrphetnxcyrooqmjbkjwcpehgesaqxowppaghmtxnfjjjthqgtbmtlexbsbkxxmgfuxklwqapmbyyhnun", expected: "nunhyybmpaqwlkxufgmxxkbsbxeltmbtgqhtjjjfnxtmhgappwoxqaseghepcwjkbjmqoorycxntehprkvxtuxuhleisuhrgkrfrf" },
      { input: "tcvihmhhwkukitvmxtiugbwpopgzorudjmivewhdwdnueiwjkvgtzfbbxaqqispgo", expected: "ogpsiqqaxbbfztgvkjwieundwdhwevimjdurozgpopwbguitxmvtikukwhhmhivct" },
      { input: "yijnpdwhtuxqwoujeujzsxhqlzdlx", expected: "xldzlqhxszjuejuowqxuthwdpnjiy" },
      { input: "tmbyweynsrwcbsldznqpwtnap", expected: "pantwpqnzdlsbcwrsnyewybmt" },
      { input: "f", expected: "f" },
      { input: "qjzetzbifqu", expected: "uqfibztezjq" },
      { input: "gpzmymdfzixfndufljjobfptybqrny", expected: "ynrqbytpfbojjlfudnfxizfdmymzpg" },
      { input: "yrrzpqsfswseyywht", expected: "thwyyeswsfsqpzrry" },
      { input: "bvaksxmugauagxwqmjc", expected: "cjmqwxgauagumxskavb" },
      { input: "qwxgbrswrnsehabm", expected: "mbahesnrwsrbgxwq" },
      { input: "foxocppcesgnixwmhfrq", expected: "qrfhmwxingsecppcoxof" },
      { input: "sxktudasayfnhebtdtp", expected: "ptdtbehnfyasadutkxs" },
      { input: "antzhyxniz", expected: "zinxyhztna" },
      { input: "uhpdffl", expected: "lffdphu" },
      { input: "xienwgirtccostoitzglljfcpc", expected: "cpcfjllgztiotsocctrigwneix" },
      { input: "bmwekygwadrsgoipjszpj", expected: "jpzsjpiogsrdawgykewmb" },
      { input: "bifqonczbmrsttmjstizkvgq", expected: "qgvkzitsjmttsrmbzcnoqfib" },
      { input: "ztgxnnfpcmkfupjngacu", expected: "ucagnjpufkmcpfnnxgtz" },
      { input: "yqigtstpvfoxctirkfrh", expected: "hrfkritcxofvptstgiqy" },
      { input: "godebmfo", expected: "ofmbedog" },
      { input: "jtzfrecbuelbbbtwyrlpwhqgkpvzg", expected: "gzvpkgqhwplrywtbbbleubcerfztj" },
      { input: "kwvyjzyfjdcrwrevrqwoxpjmzrgnxrtbnr", expected: "rnbtrxngrzmjpxowqrverwrcdjfyzjyvwk" },
      { input: "tqjv", expected: "vjqt" },
      { input: "zkopqtqfhjwqhmlkjxrvg", expected: "gvrxjklmhqwjhfqtqpokz" },
      { input: "tbrdukgjsns", expected: "snsjgkudrbt" },
      { input: "macsraohzaanblckuubidfkhdgeyojnwgqzclrssmzcinpssbupfackqkcwlanwxunnrubtlijnrlpmecqarzallvnzunvhxojhwueqqrwvqtydhemggigoqnjhcbghragkghzf", expected: "fzhgkgarhgbchjnqogiggmehdytqvwrqqeuwhjoxhvnuznvllazraqcemplrnjiltburnnuxwnalwckqkcafpubsspniczmssrlczqgwnjoyegdhkfdibuukclbnaazhoarscam" },
      { input: "dbehwytvafjshqq", expected: "qqhsjfavtywhebd" },
      { input: "tzahzpggzoigo", expected: "ogiozggpzhazt" },
      { input: "ooxcnxaxnhjudpwuaumijtmnmzhwzcinpenfzu", expected: "uzfnepniczwhzmnmtjimuauwpdujhnxaxncxoo" },
      { input: "zczftpkokqduowxnhktyn", expected: "nytkhnxwoudqkokptfzcz" },
      { input: "alkou", expected: "uokla" },
      { input: "lvmlhyz", expected: "zyhlmvl" },
      { input: "yhefemktixlyjrz", expected: "zrjylxitkmefehy" },
      { input: "btxsblgljmthezugupwtjhuyujldbulzwpgnwli", expected: "ilwngpwzlubdljuyuhjtwpuguzehtmjlglbsxtb" },
      { input: "lqbad", expected: "dabql" },
      { input: "dejfiigjdwlcpyufdqjyztwxxncyjzqvpwhgiiokrikeebmctpuj", expected: "juptcmbeekirkoiighwpvqzjycnxxwtzyjqdfuypclwdjgiifjed" },
      { input: "eholrcuillwhftzddzhpibwso", expected: "oswbiphzddztfhwlliucrlohe" },
      { input: "bpdtvymnfcjjhhegeqhmqtfmhuzemfgoabrd", expected: "drbaogfmezuhmftqmhqegehhjjcfnmyvtdpb" },
      { input: "echljgdtwre", expected: "erwtdgjlhce" },
      { input: "nlllzceuzageepkmzzxabggeixxjixtsvel", expected: "levstxijxxieggbaxzzmkpeegazueczllln" },
      { input: "guggzgkmykdezclksdysanhifztmkilnlrpdfsdwwmlvggsflsnxzwhmwheqwuhtlmjsxcsoqcjxzow", expected: "wozxjcqoscxsjmlthuwqehwmhwzxnslfsggvlmwwdsfdprlnlikmtzfihnasydsklczedkymkgzggug" },
      { input: "mqzprcwyypovnporrzicnbpplyypsgbgkncvkpuuhjmtywufcllkkkzguhbirhzhvddxvhxyagkevbsledrvjnpmskdxtaenrqxhkpkeghxdrincthfmqdgcctruvhywncyhj", expected: "jhycnwyhvurtccgdqmfhtcnirdxhgekpkhxqrneatxdksmpnjvrdelsbvekgayxhvxddvhzhribhugzkkkllcfuwytmjhuupkvcnkgbgspyylppbncizrropnvopyywcrpzqm" },
      { input: "ceelkiwpjumrflrfqvgclbudiwdcvsoqwa", expected: "awqosvcdwidublcgvqfrlfrmujpwikleec" },
      { input: "aveckbwxnubzaqgjcv", expected: "vcjgqazbunxwbkceva" },
      { input: "oyumzjnimwdyrpovzxnorchvjfqnf", expected: "fnqfjvhcronxzvoprydwminjzmuyo" },
      { input: "myzibqsbcwqnhhmhydsjkvkdbw", expected: "wbdkvkjsdyhmhhnqwcbsqbizym" },
      { input: "htrtzqwwuiustosoyfvzobiouxdlppduzrnhsu", expected: "ushnrzudppldxuoibozvfyosotsuiuwwqztrth" },
      { input: "jchefpgdglppjkrmq", expected: "qmrkjpplgdgpfehcj" },
      { input: "gytyymackraorzceqjproljrpkfpsfxagluufri", expected: "irfuulgaxfspfkprjlorpjqeczroarkcamyytyg" },
      { input: "frjjmcwauwcqkqw", expected: "wqkqcwuawcmjjrf" },
      { input: "vzumoqw", expected: "wqomuzv" },
      { input: "lvlxihtz", expected: "zthixlvl" },
      { input: "ygutrviin", expected: "niivrtugy" },
      { input: "prhzocwaiztvktpvbdvkradgdmvnucovbuuj", expected: "juubvocunvmdgdarkvdbvptkvtziawcozhrp" },
      { input: "igdqbkrjeanvg", expected: "gvnaejrkbqdgi" },
      { input: "ssqfsszrelltwaiymnc", expected: "cnmyiawtllerzssfqss" },
      { input: "kdiaflffpfsxfbxphc", expected: "chpxbfxsfpfflfaidk" },
      { input: "cryvuiuqdskrnrxiddqdlkhuydnbxrszxkaf", expected: "fakxzsrxbndyuhkldqddixrnrksdquiuvyrc" },
      { input: "htqsgawpcmjqktuuvqdaifmhjskoumcvooddqwgancamnuectacicvfcvpszplfxmawmikfzyisdry", expected: "yrdsiyzfkimwamxflpzspvcfvcicatceunmacnagwqddoovcmuoksjhmfiadqvuutkqjmcpwagsqth" },
      { input: "mjkpdqjboowvdqgvl", expected: "lvgqdvwoobjqdpkjm" },
      { input: "eetikefjqjxibbbspxoeiyrhywawaqstnp", expected: "pntsqawawyhryieoxpsbbbixjqjfekitee" },
      { input: "tcgujjnybuqn", expected: "nqubynjjugct" },
      { input: "igozteliclypomrkuphlhsawcncxougkdvj", expected: "jvdkguoxcncwashlhpukrmopylciletzogi" },
      { input: "hjx", expected: "xjh" },
      { input: "yvejkrerbyirihqdxkzmpwdhau", expected: "uahdwpmzkxdqhiriybrerkjevy" },
      { input: "izxglfzvkqeqfjwopmfrxntnqsstyoywb", expected: "bwyoytssqntnxrfmpowjfqeqkvzflgxzi" },
      { input: "iojprsezyvhziurbxut", expected: "tuxbruizhvyzesrpjoi" },
      { input: "cqgmcjugkeqkt", expected: "tkqekgujcmgqc" },
      { input: "pwvetuay", expected: "yautevwp" },
      { input: "lnbbikqbdofklv", expected: "vlkfodbqkibbnl" },
      { input: "ldgxigkpnfsbkjexnyevucvmkjwymqqxom", expected: "moxqqmywjkmvcuveynxejkbsfnpkgixgdl" },
      { input: "lmcbjuxzmtvvnzycamlamqfnaytxgzmfmfegyxvspqousjvfehtqbohqfdxgwscwdtdvoajustkskvnebbkrmokxqxjcfibjfuekhfjxfyfhlw", expected: "wlhfyfxjfhkeufjbifcjxqxkomrkbbenvksktsujaovdtdwcswgxdfqhobqthefvjsuoqpsvxygefmfmzgxtyanfqmalmacyznvvtmzxujbcml" },
      { input: "hgmmaamrqzyrxskqnoixxhp", expected: "phxxionqksxryzqrmaammgh" },
      { input: "apqxczdzmbymykklyglflphdcv", expected: "vcdhplflgylkkymybmzdzcxqpa" },
      { input: "obmppptfgdkrfqvgxzpxrcnx", expected: "xncrxpzxgvqfrkdgftpppmbo" },
      { input: "jgwzielgxnoqneseg", expected: "gesenqonxgleizwgj" },
      { input: "eau", expected: "uae" },
      { input: "l", expected: "l" },
      { input: "fjqncrycgppjhiiedjyonugvogyzralugkeljnhqxhutsufyuyaieuqkzhimnlptztdtgvtuvzilbsicnjmjcyqutsiguxnsrftasjslv", expected: "vlsjsatfrsnxugistuqycjmjncisblizvutvgtdtztplnmihzkqueiayuyfustuhxqhnjlekgularzygovgunoyjdeiihjppgcyrcnqjf" },
      { input: "milxpxuasspjrfvidibtbww", expected: "wwbtbidivfrjpssauxpxlim" },
      { input: "zgwrj", expected: "jrwgz" },
      { input: "awyaqwthezdxnhyjzpelji", expected: "ijlepzjyhnxdzehtwqaywa" },
      { input: "sfzocqvsvemqxuymturdijwjfvmkrn", expected: "nrkmvfjwjidrutmyuxqmevsvqcozfs" },
      { input: "e", expected: "e" },
      { input: "untcvouicxjexjabihcoyrokmmngssnkvubeqgkdjcgqoriyjmmngpbiiddpphnqdxglz", expected: "zlgxdqnhppddiibpgnmmjyiroqgcjdkgqebuvknssgnmmkoryochibajxejxciuovctnu" },
      { input: "pvgbo", expected: "obgvp" },
      { input: "sdsjdxryhkdsddtwmswepsmeppgrnp", expected: "pnrgppemspewsmwtddsdkhyrxdjsds" },
      { input: "dmfkatkuihxxsgtdj", expected: "jdtgsxxhiuktakfmd" },
    ],
  },
  {
    id: 3,
    title: "Find Maximum",
    slug: "find-maximum",
    level: 1,
    difficulty: "Easy",
    category: "Arrays",
    xp: 75,
    points: 100,
    description: "Read a line of space-separated integers and print the largest one.",
    inputFormat: "One line of space-separated integers.",
    outputFormat: "The maximum value.",
    constraints: ["1 <= n <= 1000"],
    examples: [{ input: "3 7 2 9 4", output: "9" }],
    starterCode: `import java.util.Scanner;

public class Main {

    public static int findMaximum(int[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String[] parts = scanner.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            nums[i] = Integer.parseInt(parts[i]);
        }
        System.out.println(findMaximum(nums));
    }
}
`,
    testCases: [
      { input: "3 7 2 9 4", expected: "9" },
      { input: "1 1 1", expected: "1" },
      { input: "-5 -2 -9", expected: "-2" },
      { input: "5", expected: "5" },
      { input: "1000000 -1000000 0", expected: "1000000" },
      { input: "4 4 4 2", expected: "4" },
      { input: "-1000000", expected: "-1000000" },
      { input: "1000000", expected: "1000000" },
      { input: "-522", expected: "-522" },
      { input: "738 205 128 -155 411 327 965 -667 117 -820 -198 213 -649 -281 759 762", expected: "965" },
      { input: "-929 -108 855 843 -271 -462 507 -619", expected: "855" },
      { input: "446 965 -152 964 847 383 798", expected: "965" },
      { input: "774 791 691 990 600 -648 -999 417 -711 153 -108 542 -388 -369 997 312", expected: "997" },
      { input: "-374 -82 878 -38 -451 -125 -819 875 120 490 87", expected: "878" },
      { input: "-47 -230 614 -871 309 -312 518 -707 410 604 -911 -554 471 -695", expected: "614" },
      { input: "-733", expected: "-733" },
      { input: "-107 -439 -234 -893 -177 532 571 592 -957 256 898 192", expected: "898" },
      { input: "-508 -213 182 472 -54 760 847 -57 -696 -307 -15 -279 -951 566 969 135 -896 -516 832 -918 609 752 745 -118 617", expected: "969" },
      { input: "-435 -359 805 742 -673 -986 470 580 170 244 234 355 812 -269 -871 -902 -36 -998 -899 236 481 -570", expected: "812" },
      { input: "0 0 -1000000 1000000 -1000000 -1000000 1000000 0 1000000 -1000000 -1000000 0 1000000 0 1000000", expected: "1000000" },
      { input: "741 -709 617 -947 181 290 970 836 -136 -896 889 87 -985 797 -759 -497", expected: "970" },
      { input: "-215 -139 969 -918 -604 391 903 915 -310 1000 -46 387 520 -257 996 967", expected: "1000" },
      { input: "382 633 -850 -209 165 -851 -603 -974 -38 371 138 198 4 -545 -839", expected: "633" },
      { input: "-654 773 -160 202 84 592 -598 190 498 506 -979 -794 336 127", expected: "773" },
      { input: "-846 751 -579 -767 792 121 -962 975 352 627 -753 -464 705 -439 -290 -847 -662 -658 -342 204 -371 277 276 300 92", expected: "975" },
      { input: "347 -909 -402 528 -988 -656 587 6 664 138 735 471 -245 -723 661 169 727 -586 -685 -318 70 437 484 -523", expected: "735" },
      { input: "358 -325 889 5 200 352 416", expected: "889" },
      { input: "-217 -838 -140 -579 -26 149 126 382 -302 262 859 -302 -979 -440 698 170 -259 -850", expected: "859" },
      { input: "-1000000 1000000 1000000 1000000 1000000 0 0 0 -1000000 0", expected: "1000000" },
      { input: "-232 -497 -869 -801 -102 -112 -731 312 -577 43 663 377 -595 -297 414 -544 224 -655 -803 -393 825", expected: "825" },
      { input: "-470 -586 331 -684 441 -549 846 945 661 -84 126 -309 -183 -220 -110 331 -684 -37 482 44 -207 -929 -326", expected: "945" },
      { input: "-278 39 815 766 -229", expected: "815" },
      { input: "419 501 -300 -269 737 -276", expected: "737" },
      { input: "-263 -945 -259 634 336 356 349 -567", expected: "634" },
      { input: "76 -138 -760 97 -580 225 272 -737 -136 401 566 -576 -769 -538 462", expected: "566" },
      { input: "-10 466 91 -283 159 -516 636 -53 141 -334 -779 -574 -834 295 -528 799 400 -34 -569", expected: "799" },
      { input: "-659", expected: "-659" },
      { input: "-976 -497 -269 -616 832 -675 -429 -719 -602 -992 358 -667", expected: "832" },
      { input: "-947 -2 278 398 -873 666", expected: "666" },
      { input: "-392 926 -712 -216 814 -855 849 -348", expected: "926" },
      { input: "329 255 -928 322 65 -549 -130 -548 732 -647 -629", expected: "732" },
      { input: "-671 -113 -863 755 -180 -156 41 -279 949 -163 -40 605 807 -642 758 -930", expected: "949" },
      { input: "-69 337 -68 -349 -533 -344 348", expected: "348" },
      { input: "979 -100 720 -449 729", expected: "979" },
      { input: "964 27 -844 93 -162 -657 -827 -232 -621 -447 277 -761 -234 411", expected: "964" },
      { input: "978 141 -265 -150 704 83 -796 315 -724 353 804 -149 747 -852 -741 715 -933 133 736", expected: "978" },
      { input: "-118 394 469 -188 -855", expected: "469" },
      { input: "-468 -572 729 -957 -578 744 -63 879 61 -951 -881 970 181 -916 -663 18", expected: "970" },
      { input: "-795 808 942", expected: "942" },
      { input: "-19 -419 843", expected: "843" },
      { input: "588 138 549 -79 433 307 999 389 -440 -626 -618 -650 505 630 441 -817 -819 230 -822 -543", expected: "999" },
      { input: "745 141 -130 140 36 -126", expected: "745" },
      { input: "-282 553 233 -688 -403 -284 -39 698 407 -457 253 786 -474 -764 -632 -754 779 947 -982 -893 -292 934 -477 760", expected: "947" },
      { input: "915 390 -991 65 -915 -885", expected: "915" },
      { input: "-388 937 596 -859 656 -237 -362 -432 447 -859 800 -951 262 379 -503 -995 -973 -693 979 996 -946", expected: "996" },
      { input: "360 -510 559 -758 56 875 97 699 55 665 -913 939 19 -851 -555 684 -338 -22 806 182 -452 706 444", expected: "939" },
      { input: "-697 -785 -756 -530 -849 923 -186", expected: "923" },
      { input: "1000000 1000000 1000000 0 0 -1000000 -1000000 0 -1000000 0 0 -1000000 1000000 1000000 1000000 0 1000000 0 -1000000 1000000 0 -1000000 0 0 1000000", expected: "1000000" },
      { input: "-630 -295", expected: "-295" },
      { input: "-575 480 -253 253 215", expected: "480" },
      { input: "516 174 965 -28 -476 -117 920 30 660 880 -23 -568 466 514 603 37 893 376 688 -258 293 -978", expected: "965" },
      { input: "-528 817 993 200 -111 924 659 648 -307", expected: "993" },
      { input: "-510 -445 -877 780 -571 -419 638 768 -799 -124 -851 -578", expected: "780" },
      { input: "252 -237 -233 -589 878 462 348 135 -90", expected: "878" },
      { input: "-692 292 -756 707 61 963 653 -260 -609 -797 55 -126 -726 429", expected: "963" },
      { input: "-417 971 68 -1000 99", expected: "971" },
      { input: "146 -738 402 -443 154 557 807 76 424 -434 -17 -332 -545 998 -297 -633 701 69 743 -819 -177 -272 671 75", expected: "998" },
      { input: "555 770 138 854 -81 -90 -836 985 -765 173", expected: "985" },
      { input: "-220 153 -432 140 -590 383 -960 -543 -637 -161 481 -921 -657 -697 -745 769 226 500 -882 -452 557", expected: "769" },
      { input: "344 -652 494", expected: "494" },
      { input: "363 -23 -24 549 -813 645 967 -130 955", expected: "967" },
      { input: "-262 -990 420 -27 -474 -62 120 158 -755 103 580 -39 437 -660 -510 -108 881", expected: "881" },
      { input: "-891", expected: "-891" },
      { input: "-655 140 -578 783 272 -849 53 264 222 110 72 811", expected: "811" },
      { input: "-419 -602 684 936 949 -461 -989 558 -247 -981 796 -229 552 396 697", expected: "949" },
      { input: "144 -462 605 904 -298 38 -731 318 973 -621 -134 -657 570 710 582", expected: "973" },
      { input: "-568 -546 802 258 -382 322 303", expected: "802" },
      { input: "-866 -736", expected: "-736" },
      { input: "-804 121 -141 -29 -977 514 -142 -903 350 -218", expected: "514" },
      { input: "505 604 703 665 -120 194 -997 -565 813 405 -923 861 -183 -318 536 161 -540 -39", expected: "861" },
      { input: "741 -677 -304 -630 -939 -719 598 -681 -662 907 42 999 501 -582 -650 85 636 376 -706 -825 -846 785 -343 145 -167", expected: "999" },
      { input: "0 0 -1000000 1000000 0 0 1000000 1000000 0 -1000000 0 -1000000", expected: "1000000" },
      { input: "-244 -399 -609 605 -155 349 -430 73 442 381", expected: "605" },
      { input: "-722 -905 -566 -378 385 -115 35 454 518 565 -853 -91 -401 523 -646 -724 99 664 785 -746 -650 -869 675 -399 -235", expected: "785" },
      { input: "407 833 -250 -68 -483 5 378 722 -289 621 592 -966 -567 -30 -35 -543 -574 -796 263 -694 -870 -710 -264", expected: "833" },
      { input: "926 -845 969 529 756 122 527 -497 -890 921 -376 -942 586 596 657 -635 -782 -616 367 588 -746", expected: "969" },
      { input: "-83 717 911 -386 913 997 491", expected: "997" },
      { input: "-281 713 933 -671 30", expected: "933" },
      { input: "-654 543 288 -409 -1000 -117 -193 935 888 -484 -226 62 -973 923 -536 51 -58", expected: "935" },
      { input: "-855 905 19 -271 591 325 -602 -535 -94 -657 -904 -398 791 42 -560 748 857", expected: "905" },
      { input: "-1000000 1000000 -1000000 1000000 1000000 0 1000000 0 -1000000 0 1000000 1000000 1000000 1000000 0 -1000000", expected: "1000000" },
      { input: "685 -946 -775 -43 842 -686 931 -314 -900 276 297 285 -181 -399 -322 -458 -845 129 -352", expected: "931" },
      { input: "-435 346 483 -254 -826 932 -425", expected: "932" },
      { input: "-495 70 -707 -944 978 608 747 -720 869 -672 860", expected: "978" },
      { input: "-163 155 715 208 108 -246 457 -564 -570 -842 -770 -87 675 173 -895", expected: "715" },
      { input: "487 900 -87 220 -437", expected: "900" },
      { input: "-89 -190 122 -588 497 -590 -995 -654 -818 964 -301 811 775 763 284 -117 946 511 394 205 -79", expected: "964" },
      { input: "270 -448 -947 924 319 -636 -271 553 284 956 188 -622 -30 54", expected: "956" },
      { input: "-686 974 721 -272 115 -784 -649 -791 234 809 0", expected: "974" },
      { input: "754 741", expected: "754" },
    ],
  },
  {
    id: 4,
    title: "Factorial of a Number",
    slug: "factorial-of-a-number",
    level: 1,
    difficulty: "Easy",
    category: "Basics",
    xp: 50,
    points: 100,
    description:
      "Given a non-negative integer n, calculate and print its factorial. The factorial of a number n is the product of all positive integers from 1 to n. For example: 5! = 5 x 4 x 3 x 2 x 1 = 120. The factorial of 0 is 1.",
    inputFormat: "One line containing a non-negative integer.",
    outputFormat: "The factorial of n.",
    constraints: ["0 <= n <= 12"],
    examples: [{ input: "5", output: "120" }],
    hint: "Start with result = 1 and multiply it by every number from 1 to n.",
    starterCode: `import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int n = scanner.nextInt();

        // Write your code here
    }
}
`,
    testCases: [
       { input: "0", expected: "1" },
  { input: "3", expected: "6" },
  { input: "6", expected: "720" },
  { input: "9", expected: "362880" },
  { input: "12", expected: "479001600" },
  { input: "2", expected: "2" },
  { input: "5", expected: "120" },
  { input: "8", expected: "40320" },
  { input: "11", expected: "39916800" },
  { input: "1", expected: "1" },
  { input: "4", expected: "24" },
  { input: "7", expected: "5040" },
  { input: "10", expected: "3628800" },
    ],
  },
  {
    id: 5,
    title: "Palindrome Checker",
    slug: "palindrome-checker",
    level: 2,
    difficulty: "Easy",
    category: "Strings",
    xp: 75,
    points: 125,
    description: "Check whether a given string reads the same forwards and backwards.",
    inputFormat: "One line containing a lowercase string.",
    outputFormat: "\"true\" or \"false\".",
    constraints: ["1 <= str.length <= 1000"],
    examples: [{ input: "madam", output: "true" }],
    starterCode: `import java.util.Scanner;

public class Main {

    public static boolean isPalindrome(String str) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String input = scanner.nextLine();
        System.out.println(isPalindrome(input));
    }
}
`,
    testCases: [
      { input: "madam", expected: "true" },
      { input: "hello", expected: "false" },
      { input: "level", expected: "true" },
      { input: "a", expected: "true" },
      { input: "abba", expected: "true" },
      { input: "ab", expected: "false" },
      { input: "ifjmmfgkqzikmfgziouxvccr", expected: "false" },
      { input: "persosrep", expected: "true" },
      { input: "afizwhumnhcpchnmuhwzifa", expected: "true" },
      { input: "ytkkxmpkkroaorkkpmxkkty", expected: "true" },
      { input: "wacadhwhinqrwmphnwfqehrsukm", expected: "false" },
      { input: "pp", expected: "true" },
      { input: "qzjpgiorfgghasjkxnhoiu", expected: "false" },
      { input: "ldbz", expected: "false" },
      { input: "gmfuoriqtbsxgmassvtmdw", expected: "false" },
      { input: "p", expected: "true" },
      { input: "w", expected: "true" },
      { input: "ikmuaroowgivucysaykp", expected: "false" },
      { input: "yy", expected: "true" },
      { input: "c", expected: "true" },
      { input: "xtvpctkwyncomnie", expected: "false" },
      { input: "z", expected: "true" },
      { input: "dcqdizaacyn", expected: "false" },
      { input: "lalcjvnfztdpfrobk", expected: "false" },
      { input: "cqc", expected: "true" },
      { input: "rudmpqiovhzcuzczyjyolyakmqpsm", expected: "false" },
      { input: "xidhkjrntgnurrvyyzc", expected: "false" },
      { input: "dtmqlnmdguc", expected: "false" },
      { input: "uokpwtidvspmdyvmbkhhbsexgrkksr", expected: "false" },
      { input: "gswksskqyubca", expected: "false" },
      { input: "dswzjheazyzcawmc", expected: "false" },
      { input: "jifsgal", expected: "false" },
      { input: "kkxcbbcxkk", expected: "true" },
      { input: "funorgoymi", expected: "false" },
      { input: "veddbzyeufkkcj", expected: "false" },
      { input: "ubdsujzkpruwf", expected: "false" },
      { input: "yqq", expected: "false" },
      { input: "ubekdryrjvynxuugyvjrttpihd", expected: "false" },
      { input: "ibrnfxtxtdgooogdtxtxfnrbi", expected: "true" },
      { input: "zasmsaz", expected: "true" },
      { input: "usfopiiidvnmsucgynooj", expected: "false" },
      { input: "wytvndsdydsdnvtyw", expected: "true" },
      { input: "eslk", expected: "false" },
      { input: "anhxhixgsyeblqpzmuvru", expected: "false" },
      { input: "fkigrkywxqwvwqxwykrgikf", expected: "true" },
      { input: "hsflmwisvhdyn", expected: "false" },
      { input: "vsgijjigsv", expected: "true" },
      { input: "uesgjhiwgwihjgseu", expected: "true" },
      { input: "jniqme", expected: "false" },
      { input: "mhwngnwhm", expected: "true" },
      { input: "ktrmzmrtk", expected: "true" },
      { input: "qpgldblptoobdnrxqhhqnso", expected: "false" },
      { input: "emuwtojpmmh", expected: "false" },
      { input: "sagcvyxv", expected: "false" },
      { input: "esjononhwdopclapbkmgeadi", expected: "false" },
      { input: "kfnwffgosolgujual", expected: "false" },
      { input: "vtdpvlneeyocnviejancxdt", expected: "false" },
      { input: "zhqzp", expected: "false" },
      { input: "i", expected: "true" },
      { input: "iohhlxpievwyblhdcelbmhxd", expected: "false" },
      { input: "cbudsultlusdubc", expected: "true" },
      { input: "ypmsuxzgjbjgzxusmpy", expected: "true" },
      { input: "qwqakrkaqwq", expected: "true" },
      { input: "wfpjnebqdqbenjpfw", expected: "true" },
      { input: "lyxwzipwylszslywpizwxyl", expected: "true" },
      { input: "uezkezibbomxkcwxrzhycvjlbx", expected: "false" },
      { input: "mxysgpbtmaiftobbjopvn", expected: "false" },
      { input: "tibxyfxtob", expected: "false" },
      { input: "eijcwjpsifyrtpddptryfispjwcjie", expected: "true" },
      { input: "twsqsvlupmlwaar", expected: "false" },
      { input: "uqxdgnnxnflgwd", expected: "false" },
      { input: "znqmhuqhieusevkbwlxhq", expected: "false" },
      { input: "xhihx", expected: "true" },
      { input: "ljmkdigvgtkrztjv", expected: "false" },
      { input: "rqxnizme", expected: "false" },
      { input: "sffs", expected: "true" },
      { input: "ilbiptpyaxvvrycknwwjyivchjrn", expected: "false" },
      { input: "gwoxkpyjehqyyqhejypkxowg", expected: "true" },
      { input: "qnjipdxmwvchlohholhcvwmxdpijnq", expected: "true" },
      { input: "uadrw", expected: "false" },
      { input: "edxngnbkvdmsadoymirgipebcdtl", expected: "false" },
      { input: "bb", expected: "true" },
      { input: "mapdwbgip", expected: "false" },
      { input: "ytlpyyglwlgvpvtgswmcspgmecug", expected: "false" },
      { input: "orqmeemqro", expected: "true" },
      { input: "tchxyoqemoomeqoyxhct", expected: "true" },
      { input: "qxlwqitiqwlxq", expected: "true" },
      { input: "rgshdluxqsinneddennisqxuldhsgr", expected: "true" },
      { input: "vhaoqdgpppdfdtamfxwke", expected: "false" },
      { input: "ljgyqcapnnpacqygjl", expected: "true" },
      { input: "fvqettztteqvf", expected: "true" },
      { input: "tmsbzbxslwwhaxravczcsulsm", expected: "false" },
      { input: "ijthtgqpasyxuxysapqgthtji", expected: "true" },
      { input: "npk", expected: "false" },
      { input: "nn", expected: "true" },
      { input: "ikddki", expected: "true" },
      { input: "uqchblqnwqyjwjyqwnqlbhcqu", expected: "true" },
      { input: "cweygimaggamigyewc", expected: "true" },
      { input: "heh", expected: "true" },
      { input: "fbvlgyil", expected: "false" },
    ],
  },
  {
    id: 6,
    title: "Count Vowels and Consonants",
    slug: "count-vowels-and-consonants",
    level: 2,
    difficulty: "Easy",
    category: "Strings",
    xp: 75,
    points: 125,
    description:
      "Given a string, count the number of vowels and consonants present in the string. The vowels are a, e, i, o, u. Consider both uppercase and lowercase letters as valid characters. Ignore spaces, digits, and special characters when counting vowels and consonants. Print the counts in the format Vowels: X and Consonants: Y.",
    inputFormat: "One line containing a string.",
    outputFormat: "Two lines: Vowels: X and Consonants: Y.",
    constraints: ["1 <= str.length <= 1000"],
    examples: [{ input: "Hello World", output: "Vowels: 3\nConsonants: 7" }],
    hint: "Convert characters to lowercase and check whether each character is a vowel. If it is an alphabetic character but not a vowel, count it as a consonant.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        String str = scanner.nextLine();

        // Write your code here

        scanner.close();
    }
}
`,
    testCases: [
      { input: "Hello World", expected: "Vowels: 3\nConsonants: 7" },
      { input: "AEIOU xyz", expected: "Vowels: 5\nConsonants: 3" },
      { input: "Java 17!", expected: "Vowels: 2\nConsonants: 2" },
      { input: "1234!@#", expected: "Vowels: 0\nConsonants: 0" },
    ],
  },
  {
    id: 7,
    title: "Count Frequency",
    slug: "count-frequency",
    level: 2,
    difficulty: "Medium",
    category: "Strings",
    xp: 100,
    points: 150,
    description:
      "Given a string on the first line and a single character on the second line, count how many times that character appears.",
    inputFormat: "Line 1: a string. Line 2: a single character.",
    outputFormat: "The count as an integer.",
    constraints: ["1 <= str.length <= 1000"],
    examples: [{ input: "banana\na", output: "3" }],
    starterCode: `import java.util.Scanner;

public class Main {

    public static int countFrequency(String str, char target) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String str = scanner.nextLine();
        char target = scanner.nextLine().trim().charAt(0);
        System.out.println(countFrequency(str, target));
    }
}
`,
    testCases: [
      { input: "banana\na", expected: "3" },
      { input: "mississippi\ns", expected: "4" },
      { input: "hello\nz", expected: "0" },
      { input: "a\na", expected: "1" },
      { input: "aaaa\na", expected: "4" },
      { input: "abcabcabc\nc", expected: "3" },
      { input: "ntkybz\nt", expected: "1" },
      { input: "jdoz\nz", expected: "1" },
      { input: "srfzpuvhjiiexnqhtihfezopzuvefnilonrmbmh\nn", expected: "3" },
      { input: "jssysxkauvtrgt\ns", expected: "3" },
      { input: "iucjjqbhs\nq", expected: "1" },
      { input: "axdzyzudtxhdugwvbsbhuwafvtwawbsv\nv", expected: "3" },
      { input: "eenqacismvlhdswmteqjqjbp\nh", expected: "1" },
      { input: "zrbjcm\nr", expected: "1" },
      { input: "nrtgw\nt", expected: "1" },
      { input: "flsiwkyykrkxydtdvutckmmwktsypsrxyi\ny", expected: "5" },
      { input: "veugyagrwssghgsgoxqqasdwtbpytq\nw", expected: "2" },
      { input: "g\nr", expected: "0" },
      { input: "stzaoszqj\no", expected: "1" },
      { input: "tnyiumrqj\nu", expected: "1" },
      { input: "zvgmzieucgsocnxknshou\nn", expected: "2" },
      { input: "ymwkhafjq\nk", expected: "1" },
      { input: "atofuxrzrhsoxbwna\ns", expected: "1" },
      { input: "umqorxsmurdaxrvtch\nr", expected: "3" },
      { input: "ahpwmxxpvufecurljsjzuoaxy\np", expected: "2" },
      { input: "ipmtinbgliphzl\nn", expected: "1" },
      { input: "lbzovsf\nx", expected: "0" },
      { input: "akqhnhwzpkrqjnowjymbjkvifqhydgohauhj\na", expected: "2" },
      { input: "lutcfosm\nv", expected: "0" },
      { input: "anwoiasfmewrnpjsucgafzzlrifzms\nd", expected: "0" },
      { input: "qyoyhboikrqwjrximqnlxqlssbqxyulqgbs\no", expected: "2" },
      { input: "bvfdlklqpaf\nk", expected: "1" },
      { input: "nabtulcbdkeelsguppm\nk", expected: "1" },
      { input: "okvmwfaqpxfisxqbwhds\ns", expected: "2" },
      { input: "yxbnhywfvcylklyjhkscyuuoyluuouyu\nu", expected: "6" },
      { input: "ovincwwvwjyjhpwx\nc", expected: "1" },
      { input: "ltuxocrqsbswbckfqjqr\nb", expected: "2" },
      { input: "auudy\na", expected: "1" },
      { input: "duikpwapzdngds\ns", expected: "1" },
      { input: "nmedqbqcur\nz", expected: "0" },
      { input: "mbaxyegaedmreldzwflztzhtbbncojbajbzvako\na", expected: "4" },
      { input: "flrqxqorwqunnnekbxuvibpzxttowopzjeoybh\ny", expected: "1" },
      { input: "rhluxubrleranjzbvagcoupijpq\na", expected: "2" },
      { input: "rnuqfzgmhufxzf\nz", expected: "2" },
      { input: "fwzivwifwqtafxe\ng", expected: "0" },
      { input: "cwkvmyarnwk\nw", expected: "2" },
      { input: "hxsisq\ni", expected: "1" },
      { input: "dpmcnhbwnldxmgmxdtbsojyyvajbkvm\nb", expected: "3" },
      { input: "tiombnhrhrdasembwlgfkwptcjhhxjcduh\nb", expected: "2" },
      { input: "ufoousaquqajhkgyuzdaqgcftgjfqhbudc\ny", expected: "1" },
      { input: "vnjyqiklnxlnvsnnyitwcwt\nu", expected: "0" },
      { input: "bfkxwtviiowhtbdqdkqhwxmbp\nl", expected: "0" },
      { input: "okvuggfjbbrxarhpedmgwjqrseyzjmwazknbiyyf\nf", expected: "2" },
      { input: "cyxuydzzormtnokpt\nj", expected: "0" },
      { input: "omgbnnrnqbjsfpkvaqqxioeac\nv", expected: "1" },
      { input: "oeeuiheuywngavytczgfzkgaipuok\nt", expected: "1" },
      { input: "aizwhgvqpoyq\nv", expected: "1" },
      { input: "ocgzpbfqp\nq", expected: "1" },
      { input: "orpmkdetqcomwpchxq\nc", expected: "2" },
      { input: "bpnroyfnquheaabggpqtqvlnx\nn", expected: "3" },
      { input: "wnfsuxcsmvazvdvi\ni", expected: "1" },
      { input: "lclrhzjoovmiyhpsgiaqpczhqgrwzcsokivkb\ni", expected: "3" },
      { input: "xnihspgjelwftwko\nj", expected: "1" },
      { input: "xutpqyugsytqoetyjnoiiwemrkzyrlhbjtzctdc\ng", expected: "1" },
      { input: "wxnprosruo\np", expected: "1" },
      { input: "nsgcruxnpevejlkobmwtmwsblrjabbnmtcta\nj", expected: "2" },
      { input: "vzlobjqnsscsogaqvivmrliympsvbvtg\np", expected: "1" },
      { input: "kmsrwokntgxpihdsprnwvjzjusmczgded\ns", expected: "3" },
      { input: "ukitojrzjfk\ni", expected: "1" },
      { input: "otzjwurroweoefjappeq\nc", expected: "0" },
      { input: "haxq\nh", expected: "1" },
      { input: "moditwtefb\nf", expected: "1" },
      { input: "phtpidijbogjblcorjnwj\nk", expected: "0" },
      { input: "jmreowvpkvpdoyurwttpfzftnrjbqvnkbrgh\nh", expected: "1" },
      { input: "nsmuhszjzrgtuqkedletpuzdpvpbejya\nl", expected: "1" },
      { input: "jvwdthanwttjemjiaobmxsnpncydrdochvfi\nx", expected: "1" },
      { input: "byhedw\ne", expected: "1" },
      { input: "opgamlyurddhaubucyorcieyxbztebbprvqsqe\nb", expected: "4" },
      { input: "xdafevewhwcqhxwfnfiknmvnupajkeclvukv\nv", expected: "4" },
      { input: "eybwufecmwrmks\np", expected: "0" },
      { input: "jzozzxzxvhsgpvhk\nx", expected: "2" },
      { input: "xvmmdbusffndrgyrtzolusofsxdhedpdistbvimc\nn", expected: "1" },
      { input: "vjnnvcsumrfrsdzkgdzohgcaurlwgqiucg\ng", expected: "4" },
      { input: "ijjdhiswkuhjmcznjjygiailsuxiurqww\nq", expected: "1" },
      { input: "asglejoinwuvktwarraeydlqxaqsnrintupp\nw", expected: "2" },
      { input: "nfrcrheptpnrhrieinkiqinzpnz\nl", expected: "0" },
      { input: "kvgxmnmofjojdtoinhbkjsaevuinbtee\nv", expected: "2" },
      { input: "kgmejvuqckjgjrknoacntdnexcj\nd", expected: "1" },
      { input: "ar\nr", expected: "1" },
      { input: "oxaqwo\nq", expected: "1" },
      { input: "burzafncqgdjijkznyvv\nz", expected: "2" },
      { input: "f\nz", expected: "0" },
      { input: "xhhzpobcaijukghlapdurajxohjthqnialx\ni", expected: "2" },
      { input: "e\ne", expected: "1" },
      { input: "huqfwtvgygkdqotgrfjpnrhnukblsnxihjb\nd", expected: "1" },
      { input: "kxpbcpxlbyevopvgezwqijuetoj\nj", expected: "2" },
      { input: "amtlppgnhvyqqxe\nk", expected: "0" },
      { input: "qwcaqluxjkabg\nv", expected: "0" },
      { input: "avlkioakkcaowx\nc", expected: "1" },
      { input: "cbdougfiyru\ny", expected: "1" },
    ],
  },
  {
    id: 8,
    title: "Remove Duplicates",
    slug: "remove-duplicates",
    level: 2,
    difficulty: "Medium",
    category: "Arrays",
    xp: 100,
    points: 150,
    description:
      "Given a sorted line of space-separated integers, print the unique values in order, space-separated.",
    inputFormat: "One line of sorted, space-separated integers.",
    outputFormat: "Unique values, space-separated, in original order.",
    constraints: ["1 <= n <= 1000"],
    examples: [{ input: "1 2 2 3 3 3 4", output: "1 2 3 4" }],
    starterCode: `import java.util.Scanner;

public class Main {

    public static String removeDuplicates(int[] nums) {
        // Write your code here
        return "";
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String[] parts = scanner.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            nums[i] = Integer.parseInt(parts[i]);
        }
        System.out.println(removeDuplicates(nums));
    }
}
`,
    testCases: [
      { input: "1 2 2 3 3 3 4", expected: "1 2 3 4" },
      { input: "5 5 5 5", expected: "5" },
      { input: "1 2 3", expected: "1 2 3" },
      { input: "5", expected: "5" },
      { input: "1 1", expected: "1" },
      { input: "-3 -3 -1 0 0 2", expected: "-3 -1 0 2" },
      { input: "-32 4 25", expected: "-32 4 25" },
      { input: "-20", expected: "-20" },
      { input: "-28", expected: "-28" },
      { input: "-41 -40 -35 -32 -27 -15 -12 -9 4 5 14 15 26 38 43 47", expected: "-41 -40 -35 -32 -27 -15 -12 -9 4 5 14 15 26 38 43 47" },
      { input: "-31 -19 -7 -5 5 37 40 48", expected: "-31 -19 -7 -5 5 37 40 48" },
      { input: "-49 -44 -35 -33 -33 -30 -12 -9 -4 -3 2 5 13 19 21 21 32 35 44 47 50", expected: "-49 -44 -35 -33 -30 -12 -9 -4 -3 2 5 13 19 21 32 35 44 47 50" },
      { input: "-47 -41 -39 -39 -32 -32 -20 -18 -8 -5 -3 13 18 19 22 25 27 32 34 35 37 38 40 43", expected: "-47 -41 -39 -32 -20 -18 -8 -5 -3 13 18 19 22 25 27 32 34 35 37 38 40 43" },
      { input: "-36", expected: "-36" },
      { input: "-47 -33 -15 -6 18 24 39 46", expected: "-47 -33 -15 -6 18 24 39 46" },
      { input: "-50 -41 -38 -33 -26 -20 -16 -5 -4 -1 10 13 17 18 28 29 30 30 39 48", expected: "-50 -41 -38 -33 -26 -20 -16 -5 -4 -1 10 13 17 18 28 29 30 39 48" },
      { input: "-40 -37 -34 -31 -19 -17 -11 -5 -3 1 10 12 23 39", expected: "-40 -37 -34 -31 -19 -17 -11 -5 -3 1 10 12 23 39" },
      { input: "-49 -48 -28 -27 -14 -5 0 2 19 28", expected: "-49 -48 -28 -27 -14 -5 0 2 19 28" },
      { input: "-47 -47 -46 -39 -37 -36 -29 -29 -24 -23 -22 -19 -10 -10 -3 2 8 13 13 22 30 36 44 48 49", expected: "-47 -46 -39 -37 -36 -29 -24 -23 -22 -19 -10 -3 2 8 13 22 30 36 44 48 49" },
      { input: "-42 -39 -35 -35 -33 -33 -33 -33 -21 -17 -13 -11 -9 -8 -2 -1 4 12 21 24 31 40", expected: "-42 -39 -35 -33 -21 -17 -13 -11 -9 -8 -2 -1 4 12 21 24 31 40" },
      { input: "-32 -31 -22 -14 -5 38 43", expected: "-32 -31 -22 -14 -5 38 43" },
      { input: "-47 -30 -21 -17 -13 -3 -2 -1 2 2 3 8 18 25 29 30 31 34 43", expected: "-47 -30 -21 -17 -13 -3 -2 -1 2 3 8 18 25 29 30 31 34 43" },
      { input: "-40 -33 -33 -29 -29 -14 -10 6 9 22 39 40 48 49", expected: "-40 -33 -29 -14 -10 6 9 22 39 40 48 49" },
      { input: "-44 -38 -37 -34 -25 -13 -2 19 25 28 31 34 39", expected: "-44 -38 -37 -34 -25 -13 -2 19 25 28 31 34 39" },
      { input: "-44 -1", expected: "-44 -1" },
      { input: "-37 -35 -23 -19 -15 -11 -10 22 30 31 42 45 47 48", expected: "-37 -35 -23 -19 -15 -11 -10 22 30 31 42 45 47 48" },
      { input: "-48 -48 -11 -11 10 25 26 39 46", expected: "-48 -11 10 25 26 39 46" },
      { input: "-48 -46 -42 -38 -32 -28 -27 -17 -15 -5 -4 -3 6 12 12 29 39 44", expected: "-48 -46 -42 -38 -32 -28 -27 -17 -15 -5 -4 -3 6 12 29 39 44" },
      { input: "-46 -36 -28 -28 -26 -20 -15 -13 -11 -8 -7 0 13 19 26 30 37 37 44", expected: "-46 -36 -28 -26 -20 -15 -13 -11 -8 -7 0 13 19 26 30 37 44" },
      { input: "-43 -39 -32 -32 -20 -17 -10 -9 -7 6 17", expected: "-43 -39 -32 -20 -17 -10 -9 -7 6 17" },
      { input: "-28 -8 6 22 26", expected: "-28 -8 6 22 26" },
      { input: "-49 -40 -29 -26 -23 -16 -13 -13 -11 -6 10 18 19 34 39 43 44 49 49 50", expected: "-49 -40 -29 -26 -23 -16 -13 -11 -6 10 18 19 34 39 43 44 49 50" },
      { input: "-30 21 35", expected: "-30 21 35" },
      { input: "-50 -44 -41 -41 -30 -27 -20 -17 -17 -15 -13 -10 -5 5 9 13 34 44", expected: "-50 -44 -41 -30 -27 -20 -17 -15 -13 -10 -5 5 9 13 34 44" },
      { input: "-43 -27 -22 -21 -13 -12 -10 -9 -1 0 16 18", expected: "-43 -27 -22 -21 -13 -12 -10 -9 -1 0 16 18" },
      { input: "-13 -13 3 12 18 19 32", expected: "-13 3 12 18 19 32" },
      { input: "-31 -29 -26 -17 -10 -9 -9 -6 6 10 18 23 27 31 37 39 48", expected: "-31 -29 -26 -17 -10 -9 -6 6 10 18 23 27 31 37 39 48" },
      { input: "-35 19 24 36", expected: "-35 19 24 36" },
      { input: "-48 -46 -40 -32 -23 12 13 27 28 40", expected: "-48 -46 -40 -32 -23 12 13 27 28 40" },
      { input: "-48 -40 -36 -28 -23 -3 11 21 22 27 36 38 39 43", expected: "-48 -40 -36 -28 -23 -3 11 21 22 27 36 38 39 43" },
      { input: "-45 -38 -34 -25 -20 -17 -2 24 34 40 44 44", expected: "-45 -38 -34 -25 -20 -17 -2 24 34 40 44" },
      { input: "-48 -48 -34 -1 1 6 16 34 46", expected: "-48 -34 -1 1 6 16 34 46" },
      { input: "-28 46", expected: "-28 46" },
      { input: "-49 -26 -22 6 11 13 17 20 27 33 40 41 43 47", expected: "-49 -26 -22 6 11 13 17 20 27 33 40 41 43 47" },
      { input: "-49 -42 -41 -34 -28 -12 -8 7 9 9 16 17 19 22 26 29 30 31 33 34 40 42 44 45", expected: "-49 -42 -41 -34 -28 -12 -8 7 9 16 17 19 22 26 29 30 31 33 34 40 42 44 45" },
      { input: "-50 -41 -40 -36 -34 -33 -23 -20 -19 -19 -16 -13 -11 5 7 13 15 19 24 36 43", expected: "-50 -41 -40 -36 -34 -33 -23 -20 -19 -16 -13 -11 5 7 13 15 19 24 36 43" },
      { input: "-31 -17 -15 1 28", expected: "-31 -17 -15 1 28" },
      { input: "-41", expected: "-41" },
      { input: "-46 -40 -39 -39 -36 -34 -24 -19 -16 -15 -10 -9 -7 0 4 15 15 17 24 29 32", expected: "-46 -40 -39 -36 -34 -24 -19 -16 -15 -10 -9 -7 0 4 15 17 24 29 32" },
      { input: "-7 14", expected: "-7 14" },
      { input: "-48 -40 -40 -33 -26 -19 -7 -3 4 27 28 29 36 43 43 46 48 49", expected: "-48 -40 -33 -26 -19 -7 -3 4 27 28 29 36 43 46 48 49" },
      { input: "8 16 18 18 22 39", expected: "8 16 18 22 39" },
      { input: "-37 -35 -34 -32 -32 -31 -21 -9 -3 0 16 43 44 50 50", expected: "-37 -35 -34 -32 -31 -21 -9 -3 0 16 43 44 50" },
      { input: "-50 -40 -40 -35 -34 -32 -30 -24 12 13 23 28 39 41", expected: "-50 -40 -35 -34 -32 -30 -24 12 13 23 28 39 41" },
      { input: "-45 -42 -34 6 21 29 34", expected: "-45 -42 -34 6 21 29 34" },
      { input: "-50 -47 -45 -43 -37 -31 -21 -20 -19 -11 -10 3 18 27 33 39 44 46", expected: "-50 -47 -45 -43 -37 -31 -21 -20 -19 -11 -10 3 18 27 33 39 44 46" },
      { input: "-43 -36 -34 -32 -9 -6 0 2 8 14 39", expected: "-43 -36 -34 -32 -9 -6 0 2 8 14 39" },
      { input: "-39 -39 -12 -8 -8 -8 2 6 20 27 34 34 38 42", expected: "-39 -12 -8 2 6 20 27 34 38 42" },
      { input: "-49 -49 -47 -38 -37 -32 -16 -12 -10 -8 -3 0 4 10 15 25 26 30 33 34 41 42 47", expected: "-49 -47 -38 -37 -32 -16 -12 -10 -8 -3 0 4 10 15 25 26 30 33 34 41 42 47" },
      { input: "-50 -35 -33 -29 -28 -27 -19 -17 -11 -8 2 2 5 7 7 15 17 18 18 25 27 28 40 44", expected: "-50 -35 -33 -29 -28 -27 -19 -17 -11 -8 2 5 7 15 17 18 25 27 28 40 44" },
      { input: "-48 -45 -36 -29 -28 -11 -10 -8 0 9 38 47", expected: "-48 -45 -36 -29 -28 -11 -10 -8 0 9 38 47" },
      { input: "-48 -45 -29 -9 -8 2 8 24 30 33 37", expected: "-48 -45 -29 -9 -8 2 8 24 30 33 37" },
      { input: "-41 -38 -20 -17 -2 13 18 24", expected: "-41 -38 -20 -17 -2 13 18 24" },
      { input: "-37 -33 -28 -19 -19 -18 -7 -6 -5 2 7 8 11 14 27 31 33 39 41 41 44", expected: "-37 -33 -28 -19 -18 -7 -6 -5 2 7 8 11 14 27 31 33 39 41 44" },
      { input: "-48 -47 -45 -28 -18 22 30 49", expected: "-48 -47 -45 -28 -18 22 30 49" },
      { input: "-42 -38 -37 -28 -15 -4 6 16 18 21 35 42 50", expected: "-42 -38 -37 -28 -15 -4 6 16 18 21 35 42 50" },
      { input: "-46 -40 -39 -36 -35 -29 -26 -25 -17 -13 -9 -5 1 4 4 13 16 19 22 30 39 43 46 47", expected: "-46 -40 -39 -36 -35 -29 -26 -25 -17 -13 -9 -5 1 4 13 16 19 22 30 39 43 46 47" },
      { input: "-50 -23 -22 -18 -15 -11 14 19 21 28 30 32 40 42", expected: "-50 -23 -22 -18 -15 -11 14 19 21 28 30 32 40 42" },
      { input: "-46 -45 -42 -40 -39 -16 -15 10 44 48", expected: "-46 -45 -42 -40 -39 -16 -15 10 44 48" },
      { input: "-41 -31 -30 -3 5 10 12 21 31 37 38", expected: "-41 -31 -30 -3 5 10 12 21 31 37 38" },
      { input: "-45 -31 -29 -27 -22 -11 -10 8 19 20 21 25 25 31 39 40 49 49", expected: "-45 -31 -29 -27 -22 -11 -10 8 19 20 21 25 31 39 40 49" },
      { input: "-32 -24 -23 -13 -9 18 19 21 32 43", expected: "-32 -24 -23 -13 -9 18 19 21 32 43" },
      { input: "-37 -21 -20 -16 -15 -5 3 4 12 16 16 17 19 21 25 27 28 41 43 49", expected: "-37 -21 -20 -16 -15 -5 3 4 12 16 17 19 21 25 27 28 41 43 49" },
      { input: "-49 -38 -20 -15 -12 -7 -3 1 5 10 10 10 21 22 25 26 33 43 45 46", expected: "-49 -38 -20 -15 -12 -7 -3 1 5 10 21 22 25 26 33 43 45 46" },
      { input: "-48 -46 -36 -18 -17 -9 -4 7 11 14 19 23 29 32 33 36 37 41", expected: "-48 -46 -36 -18 -17 -9 -4 7 11 14 19 23 29 32 33 36 37 41" },
      { input: "-29 -28 -20 -17 18 19 19 32", expected: "-29 -28 -20 -17 18 19 32" },
      { input: "-48 -48 -48 -47 -43 -41 -33 -23 -13 -13 -11 -2 0 2 6 14 18 38 40", expected: "-48 -47 -43 -41 -33 -23 -13 -11 -2 0 2 6 14 18 38 40" },
      { input: "-46 -36 -19 -19 -17 -12 -12 -10 -4 -3 5 21 22 26 34 40 49", expected: "-46 -36 -19 -17 -12 -10 -4 -3 5 21 22 26 34 40 49" },
      { input: "-44 -35 -28 38", expected: "-44 -35 -28 38" },
      { input: "-46 -45 -38 -34 -20 -3 1 5 6 16 20 37 38 40 44", expected: "-46 -45 -38 -34 -20 -3 1 5 6 16 20 37 38 40 44" },
      { input: "-45 -43 -42 -40 -37 -31 -19 -14 -10 -4 8 14 17 17 20 22 24 29 36 37 38 40 42 45", expected: "-45 -43 -42 -40 -37 -31 -19 -14 -10 -4 8 14 17 20 22 24 29 36 37 38 40 42 45" },
      { input: "-45 -42 -40 -39 -36 -30 -20 -18 -14 -5 0 12 16 23 25 26 31 36 37 44", expected: "-45 -42 -40 -39 -36 -30 -20 -18 -14 -5 0 12 16 23 25 26 31 36 37 44" },
      { input: "-42 -39 -25 23 29 35 35 43", expected: "-42 -39 -25 23 29 35 43" },
      { input: "-47 -39 -39 -25 -18 -17 -17 -11 -2 1 2 3 7 14 18 20 29 39 40 49", expected: "-47 -39 -25 -18 -17 -11 -2 1 2 3 7 14 18 20 29 39 40 49" },
      { input: "-10", expected: "-10" },
      { input: "-47 -32 -25 -22 0 2 3 8 10 46 47", expected: "-47 -32 -25 -22 0 2 3 8 10 46 47" },
      { input: "-42 -36 -32 -30 -29 -9 -9 -4 9 21 42 45 48", expected: "-42 -36 -32 -30 -29 -9 -4 9 21 42 45 48" },
      { input: "-50 -48 -44 -30 -26 -19 -9 9 17 40 42", expected: "-50 -48 -44 -30 -26 -19 -9 9 17 40 42" },
      { input: "-3", expected: "-3" },
      { input: "-43 -38 -28 -26 -15 -14 -14 -8 5 7 10 12 13 14 29 29 30 33 42 44", expected: "-43 -38 -28 -26 -15 -14 -8 5 7 10 12 13 14 29 30 33 42 44" },
      { input: "-43 -32 15 43", expected: "-43 -32 15 43" },
      { input: "-19 -18 -5 3 32 34", expected: "-19 -18 -5 3 32 34" },
      { input: "-49 -40 -32 -28 -27 -27 -17 -16 -11 4 7 10 12 23 31 42 45 49", expected: "-49 -40 -32 -28 -27 -17 -16 -11 4 7 10 12 23 31 42 45 49" },
      { input: "-44 -43 -40 -37 -36 -32 -31 -30 -27 -19 -12 -4 3 8 18 25 32", expected: "-44 -43 -40 -37 -36 -32 -31 -30 -27 -19 -12 -4 3 8 18 25 32" },
      { input: "-50 22", expected: "-50 22" },
      { input: "-48 -48 -47 -44 -41 -34 -30 -14 -7 -3 8 12 17 22 25 33 33 46", expected: "-48 -47 -44 -41 -34 -30 -14 -7 -3 8 12 17 22 25 33 46" },
      { input: "-50 -37 -28 -18 -7 -4 13 14 19 29", expected: "-50 -37 -28 -18 -7 -4 13 14 19 29" },
      { input: "-50 -35 -28 -27 13 49 50", expected: "-50 -35 -28 -27 13 49 50" },
      { input: "-49 -43 -42 -25 -25 -1 0 2", expected: "-49 -43 -42 -25 -1 0 2" },
      { input: "-50 -44 -41 -37 -28 -23 -14 -6 3 7 11 15 18 21 23 24 24 30 31 38", expected: "-50 -44 -41 -37 -28 -23 -14 -6 3 7 11 15 18 21 23 24 30 31 38" },
    ],
  },
  {
    id: 9,
    title: "Two Sum",
    slug: "two-sum",
    level: 3,
    difficulty: "Medium",
    category: "Arrays",
    xp: 150,
    points: 200,
    description:
      "Given a line of integers and a target on the next line, print the indices of the two numbers that add up to the target, space-separated.",
    inputFormat: "Line 1: space-separated integers. Line 2: target integer.",
    outputFormat: "Two indices, space-separated.",
    constraints: ["2 <= n <= 10^4", "Exactly one valid answer exists."],
    examples: [{ input: "2 7 11 15\n9", output: "0 1" }],
    starterCode: `import java.util.Scanner;

public class Main {

    public static String twoSum(int[] nums, int target) {
        // Write your code here
        return "";
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String[] parts = scanner.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            nums[i] = Integer.parseInt(parts[i]);
        }
        int target = Integer.parseInt(scanner.nextLine().trim());
        System.out.println(twoSum(nums, target));
    }
}
`,
    testCases: [
      { input: "2 7 11 15\n9", expected: "0 1" },
      { input: "3 2 4\n6", expected: "1 2" },
      { input: "3 3\n6", expected: "0 1" },
      { input: "-3 4 3 90\n0", expected: "0 2" },
      { input: "0 4 3 0\n0", expected: "0 3" },
      { input: "1 5 5 11\n10", expected: "1 2" },
      { input: "-88 98 -53 18 70 -37 23 -4 -68 4 -3 -88 -24\n0", expected: "7 9" },
      { input: "-24 -73 -89 -35 -64 56 20\n76", expected: "5 6" },
      { input: "84 63 13 19 -4 -92 -78 -61 -17 64 33 18\n-43", expected: "7 11" },
      { input: "-99 -72 -74 -24 18 80 -48 -95 88 27 -27 -64\n-138", expected: "2 11" },
      { input: "-2 -8 -13 90 33 100 -78 -97 73 -74 67\n-11", expected: "6 10" },
      { input: "60 -73 30 19 12 -50 70 81 45 50\n-123", expected: "1 5" },
      { input: "49 -69 5 -56 -1 -64 35 36 42 76 -88 -93 67\n11", expected: "3 12" },
      { input: "80 -24 -76 -18 91 -79 5 -94 -48\n-3", expected: "4 7" },
      { input: "-11 -6 85 8 -58 -52 -100 47 65 26 16\n74", expected: "0 2" },
      { input: "78 -30 -62 -87 39 -93\n-155", expected: "2 5" },
      { input: "56 38 -94 -26\n-38", expected: "0 2" },
      { input: "26 -58 31 -96 24 -65 -24 83 -28 -16\n10", expected: "0 9" },
      { input: "19 -74 70 -32 -24 37 76\n113", expected: "5 6" },
      { input: "29 54 -96 -76 -91 -74\n-67", expected: "0 2" },
      { input: "-78 -28 40 -100 48 -69\n-21", expected: "4 5" },
      { input: "37 -29 -53 30 -97 -33 -29\n67", expected: "0 3" },
      { input: "-59 -32 59 88 -46 86 -17 34 9 -94 97 -93\n13", expected: "2 4" },
      { input: "-4 -95 77 -85\n73", expected: "0 2" },
      { input: "78 67 100 -92 36\n136", expected: "2 4" },
      { input: "52 -11 1 -88 67 90 74\n-87", expected: "2 3" },
      { input: "9 -44 -92 4 -83 88 53 -50 47 -52 5 27 -23 30\n141", expected: "5 6" },
      { input: "86 72 78 -14 -97 47\n125", expected: "2 5" },
      { input: "-100 -1 81 39 53 98 66 -81\n179", expected: "2 5" },
      { input: "-66 11 -47 -40 49 -30 45 -53 -87 -17 -47 -45 21\n-104", expected: "8 9" },
      { input: "-28 11 -28 -68 36\n-57", expected: "1 3" },
      { input: "-19 -4 72 79 -6 -80\n66", expected: "2 4" },
      { input: "-4 -6 44 55 14 -98 23 90 7 -47 98 67 -78\n-71", expected: "8 12" },
      { input: "-2 -20 1 74\n75", expected: "2 3" },
      { input: "52 -62 78 -60 -21 -1 54 -58\n77", expected: "2 5" },
      { input: "86 35 -36 78 47 -8 18\n96", expected: "3 6" },
      { input: "41 -71 32 -76 -65 -60 -65 97 47 20 -30\n-10", expected: "9 10" },
      { input: "-45 61 -99 -86 50 -66 42 39 -48 -17\n-60", expected: "2 7" },
      { input: "8 -15 68 -80 45 56 -18 -82 36 8 -65 35\n-83", expected: "6 10" },
      { input: "75 72 -41 33 -74 -98 -69 -35 -80 38 16\n54", expected: "9 10" },
      { input: "-100 -49 -3 -63 -40 -82 79\n-52", expected: "1 2" },
      { input: "18 85 12 -76 -66 -33 -80 77 92 -50\n9", expected: "1 3" },
      { input: "75 -81 24 -87 37 6\n-63", expected: "2 3" },
      { input: "-5 51 -4 11 93 73 98 100 83\n181", expected: "6 8" },
      { input: "15 77 11 -60\n-45", expected: "0 3" },
      { input: "45 60 42 46 5 -17 3 17 60\n0", expected: "5 7" },
      { input: "66 19 81 -10 -83 -56 12 84 -5\n85", expected: "0 1" },
      { input: "-52 -94 7 40 83 68 53 -85 47 28 11 93\n-2", expected: "4 7" },
      { input: "61 -56 -96 47\n5", expected: "0 1" },
      { input: "26 -25 35 -93 -100 68\n-25", expected: "3 5" },
      { input: "-22 55 35 -44 -8 -49 -50\n-94", expected: "3 6" },
      { input: "-81 96 72 -36 63 0 -22 95 -53\n135", expected: "2 4" },
      { input: "-94 15 80 99 95 0\n-79", expected: "0 1" },
      { input: "68 75 93 24 -73 52 46 81 29 5 19\n80", expected: "1 9" },
      { input: "-64 19 91 28 47 -26 -52 -6 -63 -31\n-69", expected: "7 8" },
      { input: "-58 -74 -55 76 -16 3 70 -41 29\n32", expected: "5 8" },
      { input: "2 61 -69 26 -9\n17", expected: "3 4" },
      { input: "40 35 82 -36 97\n122", expected: "0 2" },
      { input: "0 -100 -77 -99 92 -74 -24 84 -44\n-123", expected: "3 6" },
      { input: "-46 -70 -37 68 -36 -7 -97 -97 -58 16 13 -11 86\n-43", expected: "4 5" },
      { input: "-91 88 -6 -82 -34 93 -21 51\n139", expected: "1 7" },
      { input: "-54 -93 32 50 -47 -98 -83 94 -83 -13\n3", expected: "3 4" },
      { input: "88 32 44 -48 25 -63 83 -34 -8 -65 42 18 -2\n-30", expected: "3 11" },
      { input: "74 -81 85 -31 -68 31 61 37 88 41 3\n64", expected: "6 10" },
      { input: "42 -15 -90 86\n128", expected: "0 3" },
      { input: "16 46 2 -96 -65\n-19", expected: "1 4" },
      { input: "99 -91 -48 12 -75 -82 73 96 72 47\n195", expected: "0 7" },
      { input: "55 22 13 96 11 36 -58 -68 59 -75 49 26 72\n47", expected: "4 5" },
      { input: "2 -5 67 97 -9\n92", expected: "1 3" },
      { input: "-65 80 -74 -95 28 -15 68 16 17 21 94 -73 -17\n-46", expected: "2 4" },
      { input: "-47 83 -3 24 -45\n-50", expected: "0 2" },
      { input: "34 -62 83 -77 -12 -91\n-168", expected: "3 5" },
      { input: "-77 96 -76 -81 75 -79 -1\n-158", expected: "0 3" },
      { input: "60 76 39 52 -45 77 99 -65 -24 -79 -57\n116", expected: "2 5" },
      { input: "-37 47 48 -36 -58 -19 -47 -12\n-49", expected: "0 7" },
      { input: "86 82 86 42 -4 -79 63 -56 16 46 -34 33 65 -13\n115", expected: "1 11" },
      { input: "22 58 -17 41 -71 71 97 85 -76 -26 3\n112", expected: "3 5" },
      { input: "58 -73 18 -67 -36 52 -65 -50 66 19 87 -66\n21", expected: "10 11" },
      { input: "91 -45 -64 -71 -94 -14 -75 55 -34 -54 -60 51\n-88", expected: "8 9" },
      { input: "97 96 -13 38 2 -10 -92 -6 -32\n32", expected: "3 7" },
      { input: "-75 -31 32 93 -92 74 -6 1 42\n-18", expected: "4 5" },
      { input: "-80 -44 -24 -28 -43 69 97 -13 -74 -79 31 -81 -16\n-92", expected: "7 9" },
      { input: "-22 -18 -28 0\n-28", expected: "2 3" },
      { input: "-24 -16 -56 -25 27 -82 24\n-106", expected: "0 5" },
      { input: "-78 -69 3 -30 -43 -88 -50 68\n-131", expected: "4 5" },
      { input: "24 35 -1 -99 -25 -42 72 76 -54 49 5 50 48\n84", expected: "1 9" },
      { input: "93 72 -90 37 25 -28 37\n-18", expected: "1 2" },
      { input: "10 -97 43 91 7 -86 77 87\n-6", expected: "1 3" },
      { input: "88 -14 -60 35\n-74", expected: "1 2" },
      { input: "85 -51 -72 49 -80 35 97 -18 59 -37 -18 82 60 52\n25", expected: "2 6" },
      { input: "-53 -72 54 48 -52 9 -57 -17 85 28 -55 51 14 97\n-124", expected: "1 4" },
      { input: "-13 75 -30 6 -37\n-31", expected: "3 4" },
      { input: "-35 66 85 0 -98 5\n31", expected: "0 1" },
      { input: "-2 68 -52 -17 61 87 -62 88 20 4\n148", expected: "4 5" },
      { input: "61 72 -47 -84 20 27 -86 76 -78 86 -42 16\n47", expected: "4 5" },
      { input: "-20 32 -1 -39 -32 -15 -84 -89 -35 -32\n-40", expected: "2 3" },
      { input: "63 11 -95 -89 89 57 -93 18 84 1 -11 -29 51\n-5", expected: "3 8" },
      { input: "-12 -51 3 68 -8 -93 -71 -20\n-91", expected: "6 7" },
      { input: "-50 76 1 69 54 50 -24 57 -81 57 -69 -25\n-106", expected: "8 11" },
      { input: "8 4 32 38 -23\n15", expected: "3 4" },
    ],
  },
  {
    id: 10,
    title: "Maximum Subarray",
    slug: "maximum-subarray",
    level: 3,
    difficulty: "Medium",
    category: "Arrays",
    xp: 150,
    points: 200,
    description:
      "Given a line of integers, find the contiguous subarray with the largest sum and print that sum.",
    inputFormat: "One line of space-separated integers (can be negative).",
    outputFormat: "The maximum subarray sum.",
    constraints: ["1 <= n <= 10^5"],
    examples: [{ input: "-2 1 -3 4 -1 2 1 -5 4", output: "6" }],
    starterCode: `import java.util.Scanner;

public class Main {

    public static int maxSubArray(int[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String[] parts = scanner.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            nums[i] = Integer.parseInt(parts[i]);
        }
        System.out.println(maxSubArray(nums));
    }
}
`,
    testCases: [
      { input: "-2 1 -3 4 -1 2 1 -5 4", expected: "6" },
      { input: "1 2 3 4", expected: "10" },
      { input: "-1 -2 -3", expected: "-1" },
      { input: "5", expected: "5" },
      { input: "-5", expected: "-5" },
      { input: "-2 -1", expected: "-1" },
      { input: "77 -46 51 54 73 -51 23 -83 5 6 -96 95 12 58 49 62 -89 73 74 37 -42 -56 -81", expected: "384" },
      { input: "64 -46 -31 68 -99 55 -11 -100 -98 50 38 54 37 39 86 -91 66 40 -8 58 14 -36 -84 47", expected: "383" },
      { input: "1 91 -80 -40 2 80 -31 8 77 -52 29 68 6 -21 97 -42 0 -39 20 36", expected: "263" },
      { input: "-38 59 -81 98 -58 69 46 89 -29 28 -98 60 0 -13 92 -39 -17 99 23", expected: "350" },
      { input: "-80 -4 96 45 -63 42 -42 -23 -58 4 19 87 10 35 -94 -58 34 69 24 -39 -9 48", expected: "155" },
      { input: "-23 -53 -33 -74 -6 -29 -53 -3 -81 -34 -28 -76 -14 -22 -54 -95 -28 -67", expected: "-3" },
      { input: "93 -16 19 -91 -53 -88 -2 72", expected: "96" },
      { input: "60 -9 -85 -51 89 -80 94 9 -34 -93", expected: "112" },
      { input: "-29 -88 -75 -86 -15 -99 -77 -54 -67 -39 -11 -67 -95 -79 -33 -1 -29 -4 -9", expected: "-1" },
      { input: "-74 -48 -8 -100 22 -88", expected: "22" },
      { input: "-36 -32 8 38 91 23 39 -54 -7", expected: "199" },
      { input: "28", expected: "28" },
      { input: "-58 46 6 -10 -84 18 71 20 83 53 -85 -33 36 -33 -71 66 4 17", expected: "245" },
      { input: "-67 15", expected: "15" },
      { input: "-41 0 -25 54 -10 29 -76 -77 28 94 -85 -5 -55 -53 53 18 -13 32 -1 -15 39", expected: "122" },
      { input: "-54 -89", expected: "-54" },
      { input: "74 -9 -68 -91 9 71 -65 -58 -98 62 -49 56 -17 77 -34 -89 31 -32 -54 79 -57 23", expected: "129" },
      { input: "-2 -24 -11 62 -66 -73 47 -82 27 79 -56 -76 -8 -87 16 -31 87 80 -43 -51 69 -2 42 58", expected: "240" },
      { input: "31 71 -40 36 -64 -92 84 -94 92 -56 -24 36 -82 16 -99 -86 -86 78 -63 -37", expected: "102" },
      { input: "56 -90", expected: "56" },
      { input: "23 -15 56 4 -68 -62 -38 47 -47", expected: "68" },
      { input: "49 -14 -43 92 -99", expected: "92" },
      { input: "5 22 38 79 -23 -19 61 86 43 -86 29 -65", expected: "292" },
      { input: "5 61 -44 20 -4 -69 96", expected: "96" },
      { input: "-41 11 73 79 3 26 97 99 -49 14 61 30 -51 -81", expected: "444" },
      { input: "88 -19 53 18 47 -1 88 -80 47 -57 40 55", expected: "279" },
      { input: "99 -10 -89 -20 45 -27 91 -3 22 2 91 40 -12 -33 64 -10 -15 24 39 29 95 51 -47", expected: "493" },
      { input: "-85 -95 -9 -51 -84", expected: "-9" },
      { input: "-75 -11 54 34 -81 38 -91 47 -78 62 -33 -43 83 -41 99 29 18 -61 97 98 99 32", expected: "453" },
      { input: "-89 -84", expected: "-84" },
      { input: "-50 91 8 21 -12 50 -53 -33 -63 -24 21 97 88 -45 89 -69 -27 48 -26 82 -93 -75 -48 35", expected: "258" },
      { input: "66 -19 -95 98 -85 82 -5 -60 89 -55", expected: "119" },
      { input: "-97 86 55 50 66 6 -99 19 -68 -68 -79 32", expected: "263" },
      { input: "46 -68 -73 -2 -91 91 47 88 -61", expected: "226" },
      { input: "4 86 -77 -54 -90 -44 40 33 -59 85 96 -40 -3 -7 -66 -94 89 -8 -45", expected: "195" },
      { input: "-93 -74 -93 -54 -6 -16 -45 32 68 15 56 97 9", expected: "277" },
      { input: "-60 -40 -84 -26 -23 -52", expected: "-23" },
      { input: "-98 -75 -16 -7 -71 -25 -90 -40 -23", expected: "-7" },
      { input: "-50 -76 -7 -75 -92 -36", expected: "-7" },
      { input: "-27 -83 -80 -67 -75 -89 -6 -73 -24 -29 -47 -76 -83 -44 -47 -82 -55 -66", expected: "-6" },
      { input: "18 -62 30 38 -9 90 -62 -76 20 6 -68", expected: "149" },
      { input: "78 49 -51", expected: "127" },
      { input: "-73 42 -44 90 -6 59 93 82 -100 51 48 -8 -19 67 76 -97 5 99 90 -1 33", expected: "562" },
      { input: "-79 -63 -98 -61 -29 -80 -70 -18 -10 -84 -92 -77 -73 -1 -76 -98 -8 -83 -24", expected: "-1" },
      { input: "-44 -27 54", expected: "54" },
      { input: "53 -40 84 -94 -58 48 54 91 -63 -73 -31", expected: "193" },
      { input: "-90", expected: "-90" },
      { input: "-24 -16 -99 -10 -6 -95 -42 -34 -98 -1 -82 -20 -89 -96 -67 -32 -55 -46 -89 -85 -89 -98 -28", expected: "-1" },
      { input: "47 -53 18 71 -35 -85 -21 41 -29 -34 25 95 -37", expected: "120" },
      { input: "20 -22 -91 -45 83 14 42 86 3 -45", expected: "228" },
      { input: "-42 -65 1 -44 22 33 -15 2 67 52 55 18 -18 71 -54", expected: "287" },
      { input: "28 82 -87 -4 77 51 91 -29 -12 20 -38 -97 -47", expected: "238" },
      { input: "-36 -20 55 39 86 -95 -55 21", expected: "180" },
      { input: "70 93 -53 -29 100 83 -54 60 86 -65 -77 98 19 -100 44 -20 -45 -94 -22 -90 35", expected: "356" },
      { input: "71 92 44 -71 22 60 46 -56 -48 -34 35 48 36 76 3 -67 -82 74 -26", expected: "324" },
      { input: "74 -63 -9 24 60 37 -79 48 75 44 -14 -24 -65 39 75 68 19", expected: "309" },
      { input: "-25 3 5 -19 -70", expected: "8" },
      { input: "-39 -93 -74 -81 -7 -39 -100 -58 -88 -96 -53 -12 -96 -33 -87 -66 -25 -13", expected: "-7" },
      { input: "69 -72 -95 49 -18", expected: "69" },
      { input: "-5 -93 -40 49 0 -51 -22 -43 -83 -17 94 59 22 -41 96", expected: "230" },
      { input: "21 78 55 -12 68 94 60 -25 -47 -1 -92 47 54 4 26 63 57 22 -85 -7 80 -21", expected: "472" },
      { input: "-17 69 62 20 -33 -10 -44 -16 -51 -48 77 -51", expected: "151" },
      { input: "-71 41 -98 15", expected: "41" },
      { input: "50 93 -99 52 29 68 -97 -76 -36 38 6 62", expected: "193" },
      { input: "-31 -13 8 70 0 88 -70 -56 26 -9", expected: "166" },
      { input: "-53 -46 -1 -7 -80 -7 -12 -22 -44 -5 -1 -83 -30 -30 -3 -93 -13 -48 -39 -38 -43 -79", expected: "-1" },
      { input: "37 5 -45 -66 -32 20 -62", expected: "42" },
      { input: "70 -15 68 -52 -46 -52 -25 -42 24 -22 -70 -15 -30 -61", expected: "123" },
      { input: "77 71 -64 99 -84 100 33 -24 69 0 -35 -40 53 -71 -73 40 33 -11 -6 43 17 -54 29", expected: "277" },
      { input: "51 21 65 -40 -27 69 18 -24 -51 -25 84 73 -23 19 3 34 -90 16", expected: "247" },
      { input: "-60 -77 -46 -57 -37", expected: "-37" },
      { input: "71", expected: "71" },
      { input: "-100 -100 -49 -81 -80 -52 -85", expected: "-49" },
      { input: "93 -39 -16 -48 1 -87 -60 13 45 58 22 86 7 -49 63 -76 62 -64 40 34 -98 20 55 42", expected: "260" },
      { input: "22 -27 4 -68 5 90 58 38 -94 -21 73 -3 30 96 -58 87 -59 -66 21 -24 75 -89 -61", expected: "301" },
      { input: "87 85 96 49 -93", expected: "317" },
      { input: "-29 -52 -92 69 59 -30 86 83 2", expected: "269" },
      { input: "-36 75 -86 -100 20", expected: "75" },
      { input: "-2 -69 -18 -60 -2 -32 -24 -69 -93 -74 -79 -16 -11 -66 -11", expected: "-2" },
      { input: "-32 -33 46 -1 -77 -51 63 -73 -80 -32 -86 76", expected: "76" },
      { input: "-69 50 -49 72 -62 77 39 98 20 31 -46 15 69 -69", expected: "314" },
      { input: "-81 86 100 -54 -83 100 -86 -33 -97 41 -72 6", expected: "186" },
      { input: "-87 10 -9 -74", expected: "10" },
      { input: "61 -42 9 -3 24 38 -57 -22 72 -65 -32 15 35 -4 -37 73 -21 -68 62", expected: "87" },
      { input: "-76 -94 22 -79 -37 18 -18 15 42 -43 92 49 100 26 -43 40 -42 -96 -58 -20 -34 40 35 -41", expected: "281" },
      { input: "-75 -1 81 -79 55 -39 -76 30 31 1 41 -42 65 89 83 13 24 -72 -49 64", expected: "335" },
      { input: "36 44 82 68 -83 11 -47 86", expected: "230" },
      { input: "25 78 -90 3 -36 30 63 63 -93 -47 17 -60 -27 -40 -37 -50 63 47 -53 -69 -78 -54 4 90 8", expected: "156" },
      { input: "-56 -45 -55 -100 -87", expected: "-45" },
      { input: "34 43 -14 39 10 -71 -89 7 30 71 -4 -5 -98 -28 9", expected: "112" },
      { input: "-70 -48 -48 87 -46 47 31 8 -67 -69 88 55 -7 -43 -12", expected: "143" },
      { input: "-27 -34 -87 62 47 85 -48 30", expected: "194" },
      { input: "-41 15 31 -21 63 79 -64 -58 -87 68 49 -76 -30 73 38 47 -90 -68 -29 63 -22 -4", expected: "169" },
      { input: "74 15 65 54 91 -76 -26 -5 -28 7 73 -59", expected: "299" },
    ],
  },
  {
    id: 11,
    title: "Matrix Diagonal Sum",
    slug: "matrix-diagonal-sum",
    level: 3,
    difficulty: "Medium",
    category: "Arrays",
    xp: 125,
    points: 175,
    description:
      "Given an n×n matrix of integers, calculate the sum of both diagonals. If the matrix has an odd dimension, the center element (which belongs to both diagonals) should only be counted once.",
    inputFormat: "First line: integer n (the dimension). Next n lines: n space-separated integers each.",
    outputFormat: "A single integer: the diagonal sum.",
    constraints: ["1 <= n <= 100", "-100 <= matrix[i][j] <= 100"],
    examples: [{ input: "3\n1 2 3\n4 5 6\n7 8 9", output: "25" }],
    hint: "Iterate through each row index i. The primary diagonal element is matrix[i][i] and the secondary diagonal element is matrix[i][n-1-i]. Check if they overlap when i == n-1-i.",
    starterCode: `import java.util.Scanner;

public class Main {

    public static int diagonalSum(int[][] matrix, int n) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int[][] matrix = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                matrix[i][j] = scanner.nextInt();
            }
        }
        System.out.println(diagonalSum(matrix, n));
    }
}
`,
    testCases: [
      { input: "3\n1 2 3\n4 5 6\n7 8 9", expected: "25" },
      { input: "1\n5", expected: "5" },
      { input: "2\n1 2\n3 4", expected: "10" },
      { input: "4\n1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16", expected: "68" },
      { input: "1\n0", expected: "0" },
      { input: "1\n-50", expected: "-50" },
      { input: "3\n0 0 0\n0 0 0\n0 0 0", expected: "0" },
      { input: "3\n-1 -2 -3\n-4 -5 -6\n-7 -8 -9", expected: "-25" },
      { input: "5\n1 0 0 0 1\n0 1 0 1 0\n0 0 1 0 0\n0 1 0 1 0\n1 0 0 0 1", expected: "9" },
      { input: "2\n100 -100\n-100 100", expected: "0" },
      { input: "3\n100 0 -100\n0 50 0\n-100 0 100", expected: "150" },
      { input: "4\n10 20 30 40\n50 60 70 80\n90 11 12 13\n14 15 16 17", expected: "232" },
      { input: "5\n1 2 3 4 5\n6 7 8 9 10\n11 12 13 14 15\n16 17 18 19 20\n21 22 23 24 25", expected: "65" },
      { input: "2\n-1 -1\n-1 -1", expected: "-4" },
      { input: "3\n99 0 1\n0 -99 0\n1 0 99", expected: "100" },
      { input: "6\n1 0 0 0 0 6\n0 2 0 0 5 0\n0 0 3 4 0 0\n0 0 7 8 0 0\n0 9 0 0 10 0\n11 0 0 0 0 12", expected: "78" },
    ],
  },
  {
    id: 12,
    title: "Longest Common Subsequence",
    slug: "longest-common-subsequence",
    level: 4,
    difficulty: "Hard",
    category: "Dynamic Programming",
    xp: 200,
    points: 300,
    description:
      "Given two strings, find the length of their longest common subsequence. A subsequence is a sequence that can be derived from another sequence by deleting zero or more elements without changing the order of the remaining elements.",
    inputFormat: "Two lines, each containing a string.",
    outputFormat: "A single integer: the length of the longest common subsequence.",
    constraints: ["1 <= str1.length, str2.length <= 1000"],
    examples: [{ input: "abcde\nace", output: "3" }],
    hint: "Use a 2D DP table where dp[i][j] represents the LCS length of str1[0..i-1] and str2[0..j-1]. If characters match, dp[i][j] = dp[i-1][j-1] + 1; otherwise dp[i][j] = max(dp[i-1][j], dp[i][j-1]).",
    starterCode: `import java.util.Scanner;

public class Main {

    public static int longestCommonSubsequence(String text1, String text2) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String text1 = scanner.nextLine();
        String text2 = scanner.nextLine();
        System.out.println(longestCommonSubsequence(text1, text2));
    }
}
`,
    testCases: [
      { input: "abcde\nace", expected: "3" },
      { input: "abc\nabc", expected: "3" },
      { input: "abc\ndef", expected: "0" },
      { input: "a\na", expected: "1" },
      { input: "a\nb", expected: "0" },
      { input: "abcdef\nfbdamn", expected: "2" },
      { input: "oxcpqrsvwf\nshmtulqrypy", expected: "2" },
      { input: "abcba\nabcbcba", expected: "5" },
      { input: "aaaa\naa", expected: "2" },
      { input: "programming\ncontest", expected: "2" },
      { input: "abcdefghij\njihgfedcba", expected: "1" },
      { input: "aab\nazb", expected: "2" },
      { input: "bsbininm\njmjkbkjkv", expected: "2" },
      { input: "dynamic\nprogramming", expected: "3" },
      { input: "longest\nstone", expected: "3" },
      { input: "abcbdab\nbdcaba", expected: "4" },
      { input: "xmjyauz\nmzjawxu", expected: "4" },
      { input: "zzzzz\nzzzzz", expected: "5" },
      { input: "abcdefghijklmno\nacegikmo", expected: "8" },
      { input: "thequickbrownfox\njumpsoverthelazydog", expected: "6" },
    ],
  },
  {
    id: 13,
    title: "Merge Intervals",
    slug: "merge-intervals",
    level: 4,
    difficulty: "Hard",
    category: "Arrays",
    xp: 200,
    points: 300,
    description:
      "Given a collection of intervals where each interval is represented as two integers (start and end), merge all overlapping intervals and print the resulting non-overlapping intervals sorted by start time. Two intervals overlap if one starts before or when the other ends.",
    inputFormat: "First line: integer n (number of intervals). Next n lines: two space-separated integers representing start and end of each interval.",
    outputFormat: "Each merged interval on its own line as 'start end', sorted by start time.",
    constraints: ["1 <= n <= 1000", "0 <= start <= end <= 10000"],
    examples: [{ input: "4\n1 3\n2 6\n8 10\n15 18", output: "1 6\n8 10\n15 18" }],
    hint: "Sort the intervals by start time. Then iterate through them and merge with the previous interval if the current start <= previous end.",
    starterCode: `import java.util.Scanner;
import java.util.Arrays;
import java.util.ArrayList;

public class Main {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int[][] intervals = new int[n][2];
        for (int i = 0; i < n; i++) {
            intervals[i][0] = scanner.nextInt();
            intervals[i][1] = scanner.nextInt();
        }

        // Write your merging logic here

    }
}
`,
    testCases: [
      { input: "4\n1 3\n2 6\n8 10\n15 18", expected: "1 6\n8 10\n15 18" },
      { input: "2\n1 4\n4 5", expected: "1 5" },
      { input: "1\n0 0", expected: "0 0" },
      { input: "1\n5 10", expected: "5 10" },
      { input: "3\n1 10\n2 3\n4 5", expected: "1 10" },
      { input: "3\n1 2\n3 4\n5 6", expected: "1 2\n3 4\n5 6" },
      { input: "5\n1 4\n0 4\n3 5\n2 3\n6 8", expected: "0 5\n6 8" },
      { input: "2\n1 4\n2 3", expected: "1 4" },
      { input: "3\n0 0\n0 0\n0 0", expected: "0 0" },
      { input: "4\n1 5\n6 10\n11 15\n16 20", expected: "1 5\n6 10\n11 15\n16 20" },
      { input: "3\n1 100\n50 150\n140 200", expected: "1 200" },
      { input: "5\n5 10\n1 3\n2 6\n15 20\n17 25", expected: "1 10\n15 25" },
      { input: "4\n1 2\n2 3\n3 4\n4 5", expected: "1 5" },
      { input: "3\n10 20\n1 5\n6 9", expected: "1 5\n6 9\n10 20" },
      { input: "6\n1 3\n5 7\n9 11\n2 4\n6 8\n10 12", expected: "1 4\n5 8\n9 12" },
      { input: "1\n0 10000", expected: "0 10000" },
      { input: "2\n0 0\n10000 10000", expected: "0 0\n10000 10000" },
      { input: "3\n1 1\n1 1\n1 1", expected: "1 1" },
      { input: "4\n100 200\n150 250\n300 400\n350 500", expected: "100 250\n300 500" },
      { input: "5\n1 2\n3 4\n5 6\n7 8\n9 10", expected: "1 2\n3 4\n5 6\n7 8\n9 10" },
    ],
  },
  {
    id: 14,
    title: "FizzBuzz",
    slug: "fizzbuzz",
    level: 1,
    difficulty: "Easy",
    category: "Basics",
    xp: 50,
    points: 100,
    description:
      "Given a positive integer n, print numbers from 1 to n. But for multiples of 3, print 'Fizz' instead of the number. For multiples of 5, print 'Buzz'. For numbers which are multiples of both 3 and 5, print 'FizzBuzz'.",
    inputFormat: "One line containing a positive integer n.",
    outputFormat: "Print each result on its own line from 1 to n.",
    constraints: ["1 <= n <= 100"],
    examples: [{ input: "5", output: "1\n2\nFizz\n4\nBuzz" }],
    hint: "Check divisibility by 15 first (both 3 and 5), then by 3, then by 5.",
    starterCode: `import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();

        // Write your code here
    }
}
`,
    testCases: [
      { input: "1", expected: "1" },
      { input: "3", expected: "1\n2\nFizz" },
      { input: "5", expected: "1\n2\nFizz\n4\nBuzz" },
      { input: "15", expected: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz" },
      { input: "16", expected: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n16" },
      { input: "2", expected: "1\n2" },
      { input: "6", expected: "1\n2\nFizz\n4\nBuzz\nFizz" },
      { input: "10", expected: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz" },
      { input: "30", expected: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n16\n17\nFizz\n19\nBuzz\nFizz\n22\n23\nFizz\nBuzz\n26\nFizz\n28\n29\nFizzBuzz" },
      { input: "4", expected: "1\n2\nFizz\n4" },
      { input: "9", expected: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz" },
      { input: "20", expected: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n16\n17\nFizz\n19\nBuzz" },
    ],
  },
  {
    id: 15,
    title: "Valid Parentheses",
    slug: "valid-parentheses",
    level: 3,
    difficulty: "Medium",
    category: "Strings",
    xp: 125,
    points: 175,
    description:
      "Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. An input string is valid if: open brackets are closed by the same type of brackets, and open brackets are closed in the correct order. Every close bracket has a corresponding open bracket of the same type.",
    inputFormat: "One line containing a string of bracket characters.",
    outputFormat: "'true' or 'false'.",
    constraints: ["1 <= str.length <= 10000"],
    examples: [{ input: "()", output: "true" }],
    hint: "Use a stack. Push each opening bracket. For each closing bracket, check if the stack top has the matching opening bracket. At the end, the stack should be empty.",
    starterCode: `import java.util.Scanner;
import java.util.Stack;

public class Main {

    public static boolean isValid(String s) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String input = scanner.nextLine();
        System.out.println(isValid(input));
    }
}
`,
    testCases: [
      { input: "()", expected: "true" },
      { input: "()[]{}", expected: "true" },
      { input: "(]", expected: "false" },
      { input: "([)]", expected: "false" },
      { input: "{[]}", expected: "true" },
      { input: "(", expected: "false" },
      { input: ")", expected: "false" },
      { input: "((()))", expected: "true" },
      { input: "{[()]}", expected: "true" },
      { input: "{{{{", expected: "false" },
      { input: "}}}", expected: "false" },
      { input: "({[]})", expected: "true" },
      { input: "[({})]", expected: "true" },
      { input: "[(])", expected: "false" },
      { input: "(((((((((())))))))))", expected: "true" },
      { input: "{", expected: "false" },
      { input: "[", expected: "false" },
      { input: "()[", expected: "false" },
      { input: "({})[{}]", expected: "true" },
      { input: "((({{{[[[]]]}}})))", expected: "true" },
    ],
  },
  {
    id: 16,
    title: "Binary Search",
    slug: "binary-search",
    level: 4,
    difficulty: "Hard",
    category: "Arrays",
    xp: 175,
    points: 250,
    description:
      "Given a sorted array of integers and a target value, implement binary search to find the index of the target. If the target is not found, return -1.",
    inputFormat: "Line 1: space-separated sorted integers. Line 2: the target integer.",
    outputFormat: "The index of the target (0-based), or -1 if not found.",
    constraints: ["1 <= n <= 10^5", "Array is sorted in ascending order"],
    examples: [{ input: "-1 0 3 5 9 12\n9", output: "4" }],
    hint: "Maintain two pointers (low and high). Calculate mid = (low + high) / 2. Compare the middle element with the target and narrow the search space accordingly.",
    starterCode: `import java.util.Scanner;

public class Main {

    public static int binarySearch(int[] nums, int target) {
        // Write your code here
        return -1;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String[] parts = scanner.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            nums[i] = Integer.parseInt(parts[i]);
        }
        int target = Integer.parseInt(scanner.nextLine().trim());
        System.out.println(binarySearch(nums, target));
    }
}
`,
    testCases: [
      { input: "-1 0 3 5 9 12\n9", expected: "4" },
      { input: "-1 0 3 5 9 12\n2", expected: "-1" },
      { input: "5\n5", expected: "0" },
      { input: "5\n-1", expected: "-1" },
      { input: "1 2 3 4 5 6 7 8 9 10\n1", expected: "0" },
      { input: "1 2 3 4 5 6 7 8 9 10\n10", expected: "9" },
      { input: "1 2 3 4 5 6 7 8 9 10\n5", expected: "4" },
      { input: "1 2 3 4 5 6 7 8 9 10\n11", expected: "-1" },
      { input: "1 2 3 4 5 6 7 8 9 10\n0", expected: "-1" },
      { input: "-100 -50 -25 0 25 50 100\n-25", expected: "2" },
      { input: "-100 -50 -25 0 25 50 100\n100", expected: "6" },
      { input: "-100 -50 -25 0 25 50 100\n-100", expected: "0" },
      { input: "-100 -50 -25 0 25 50 100\n99", expected: "-1" },
      { input: "2 4\n2", expected: "0" },
      { input: "2 4\n4", expected: "1" },
      { input: "2 4\n3", expected: "-1" },
      { input: "-1000000 0 1000000\n0", expected: "1" },
      { input: "-1000000 0 1000000\n-1000000", expected: "0" },
      { input: "-1000000 0 1000000\n999999", expected: "-1" },
      { input: "1 3 5 7 9 11 13 15 17 19 21 23 25 27 29\n15", expected: "7" },
    ],
  },
  {
    id: 17,
    title: "Valid Anagram",
    slug: "valid-anagram",
    level: 1,
    difficulty: "Easy",
    category: "Strings",
    xp: 50,
    points: 100,
    description: "Given two strings s and t, return true if t is an anagram of s (contains identical characters with identical frequencies), and false otherwise.",
    inputFormat: "Two space-separated strings on one line.",
    outputFormat: "A single boolean: true or false.",
    constraints: ["1 <= s.length, t.length <= 5 * 10^4","s and t consist of lowercase English letters."],
    examples: [
      {
            "input": "anagram nagaram",
            "output": "true"
      },
      {
            "input": "rat car",
            "output": "false"
      }
],
    hint: "Sort both strings or count character frequencies using an array of size 26.",
    starterCode: "import java.util.Scanner;\nimport java.util.Arrays;\n\npublic class Main {\n\n    public static boolean isAnagram(String s, String t) {\n        // Write your code here\n        return false;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.next();\n        String t = scanner.next();\n        System.out.println(isAnagram(s, t));\n    }\n}\n",
    testCases: [
      {
            "input": "anagram nagaram",
            "expected": "true"
      },
      {
            "input": "rat car",
            "expected": "false"
      },
      {
            "input": "a a",
            "expected": "true"
      },
      {
            "input": "ab ba",
            "expected": "true"
      },
      {
            "input": "ab ac",
            "expected": "false"
      },
      {
            "input": "silent listen",
            "expected": "true"
      },
      {
            "input": "triangle integral",
            "expected": "true"
      },
      {
            "input": "apple papel",
            "expected": "true"
      },
      {
            "input": "hello world",
            "expected": "false"
      },
      {
            "input": "abcde edcba",
            "expected": "true"
      },
      {
            "input": "a b",
            "expected": "false"
      },
      {
            "input": "cinema iceman",
            "expected": "true"
      },
      {
            "input": "aabbcc bbaacc",
            "expected": "true"
      },
      {
            "input": "aabbcc aabbcd",
            "expected": "false"
      },
      {
            "input": "racecar carrace",
            "expected": "true"
      },
      {
            "input": "study dusty",
            "expected": "true"
      }
],
  },
  {
    id: 18,
    title: "Count Even Numbers",
    slug: "count-even-numbers",
    level: 1,
    difficulty: "Easy",
    category: "Arrays",
    xp: 50,
    points: 100,
    description: "Given an array of integers, count and print how many numbers are even.",
    inputFormat: "First line contains n (array length). Second line contains n space-separated integers.",
    outputFormat: "A single integer: the count of even elements.",
    constraints: ["1 <= n <= 10^4","-10^5 <= nums[i] <= 10^5"],
    examples: [
      {
            "input": "5\n1 2 3 4 5",
            "output": "2"
      }
],
    hint: "A number x is even if x % 2 == 0.",
    starterCode: "import java.util.Scanner;\n\npublic class Main {\n\n    public static int countEvens(int[] nums) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) {\n            nums[i] = scanner.nextInt();\n        }\n        System.out.println(countEvens(nums));\n    }\n}\n",
    testCases: [
      {
            "input": "5\n1 2 3 4 5",
            "expected": "2"
      },
      {
            "input": "5\n2 4 6 8 10",
            "expected": "5"
      },
      {
            "input": "5\n1 3 5 7 9",
            "expected": "0"
      },
      {
            "input": "1\n0",
            "expected": "1"
      },
      {
            "input": "1\n2",
            "expected": "1"
      },
      {
            "input": "1\n1",
            "expected": "0"
      },
      {
            "input": "3\n-2 -4 -6",
            "expected": "3"
      },
      {
            "input": "4\n-1 -3 2 4",
            "expected": "2"
      },
      {
            "input": "5\n100 201 302 403 504",
            "expected": "3"
      },
      {
            "input": "4\n0 0 0 0",
            "expected": "4"
      },
      {
            "input": "5\n-10 10 -5 5 0",
            "expected": "3"
      },
      {
            "input": "6\n7 14 21 28 35 42",
            "expected": "3"
      },
      {
            "input": "3\n99 101 103",
            "expected": "0"
      },
      {
            "input": "4\n88 90 92 94",
            "expected": "4"
      },
      {
            "input": "4\n1 1 1 2",
            "expected": "1"
      },
      {
            "input": "3\n1000000 999999 2",
            "expected": "2"
      }
],
  },
  {
    id: 19,
    title: "Missing Number",
    slug: "missing-number",
    level: 2,
    difficulty: "Easy",
    category: "Basics",
    xp: 50,
    points: 100,
    description: "Given an array containing n distinct numbers in the range [0, n], find and return the only number in the range that is missing.",
    inputFormat: "First line contains n. Second line contains n space-separated integers in range [0, n].",
    outputFormat: "The single missing integer.",
    constraints: ["1 <= n <= 10^4","0 <= nums[i] <= n","All values are distinct."],
    examples: [
      {
            "input": "3\n3 0 1",
            "output": "2"
      },
      {
            "input": "2\n0 1",
            "output": "2"
      }
],
    hint: "The sum of numbers from 0 to n is n * (n + 1) / 2. Subtract the array's sum from this expected sum.",
    starterCode: "import java.util.Scanner;\n\npublic class Main {\n\n    public static int missingNumber(int[] nums, int n) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) {\n            nums[i] = scanner.nextInt();\n        }\n        System.out.println(missingNumber(nums, n));\n    }\n}\n",
    testCases: [
      {
            "input": "3\n3 0 1",
            "expected": "2"
      },
      {
            "input": "2\n0 1",
            "expected": "2"
      },
      {
            "input": "9\n9 6 4 2 3 5 7 0 1",
            "expected": "8"
      },
      {
            "input": "1\n0",
            "expected": "1"
      },
      {
            "input": "1\n1",
            "expected": "0"
      },
      {
            "input": "2\n1 2",
            "expected": "0"
      },
      {
            "input": "2\n0 2",
            "expected": "1"
      },
      {
            "input": "5\n2 0 3 1 5",
            "expected": "4"
      },
      {
            "input": "8\n0 1 2 3 4 5 6 8",
            "expected": "7"
      },
      {
            "input": "5\n1 2 3 4 5",
            "expected": "0"
      },
      {
            "input": "5\n0 1 2 3 4",
            "expected": "5"
      },
      {
            "input": "8\n4 3 2 1 0 6 7 8",
            "expected": "5"
      },
      {
            "input": "6\n5 4 3 2 1 0",
            "expected": "6"
      },
      {
            "input": "7\n6 5 4 3 2 1 0",
            "expected": "7"
      },
      {
            "input": "8\n2 3 1 0 5 6 4 8",
            "expected": "7"
      },
      {
            "input": "9\n8 7 6 5 4 3 2 1 0",
            "expected": "9"
      }
],
  },
  {
    id: 20,
    title: "First Unique Character",
    slug: "first-unique-character",
    level: 2,
    difficulty: "Medium",
    category: "HashMap",
    xp: 75,
    points: 150,
    description: "Given a string s, find the first non-repeating character in it and print its 0-based index. If no such character exists, print -1.",
    inputFormat: "One line containing string s.",
    outputFormat: "A single integer: 0-based index of the first non-repeating character or -1.",
    constraints: ["1 <= s.length <= 10^5","s consists of only lowercase English letters."],
    examples: [
      {
            "input": "leetcode",
            "output": "0"
      },
      {
            "input": "loveleetcode",
            "output": "2"
      },
      {
            "input": "aabb",
            "output": "-1"
      }
],
    hint: "Count the frequency of each character in a frequency map or array, then scan the string again to find the first character with frequency 1.",
    starterCode: "import java.util.Scanner;\nimport java.util.HashMap;\n\npublic class Main {\n\n    public static int firstUniqChar(String s) {\n        // Write your code here\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.next();\n        System.out.println(firstUniqChar(s));\n    }\n}\n",
    testCases: [
      {
            "input": "leetcode",
            "expected": "0"
      },
      {
            "input": "loveleetcode",
            "expected": "2"
      },
      {
            "input": "aabb",
            "expected": "-1"
      },
      {
            "input": "z",
            "expected": "0"
      },
      {
            "input": "aadada",
            "expected": "-1"
      },
      {
            "input": "abcde",
            "expected": "0"
      },
      {
            "input": "swiss",
            "expected": "1"
      },
      {
            "input": "codeclash",
            "expected": "1"
      },
      {
            "input": "success",
            "expected": "1"
      },
      {
            "input": "character",
            "expected": "1"
      },
      {
            "input": "stress",
            "expected": "1"
      },
      {
            "input": "teeter",
            "expected": "5"
      },
      {
            "input": "abba",
            "expected": "-1"
      },
      {
            "input": "abcdefghijklmnopqrstuvwxyz",
            "expected": "0"
      },
      {
            "input": "zzzyyyxxxw",
            "expected": "9"
      },
      {
            "input": "racecar",
            "expected": "3"
      }
],
  },
  {
    id: 21,
    title: "Longest Substring Without Repeating Characters",
    slug: "longest-substring-without-repeating",
    level: 3,
    difficulty: "Medium",
    category: "Strings",
    xp: 80,
    points: 160,
    description: "Given a string s, find the length of the longest substring without duplicate characters.",
    inputFormat: "A single line containing string s.",
    outputFormat: "A single integer: length of the longest substring without repeating characters.",
    constraints: ["0 <= s.length <= 5 * 10^4"],
    examples: [
      {
            "input": "abcabcbb",
            "output": "3"
      },
      {
            "input": "bbbbb",
            "output": "1"
      },
      {
            "input": "pwwkew",
            "output": "3"
      }
],
    hint: "Use a sliding window with a HashSet to keep track of current characters.",
    starterCode: "import java.util.Scanner;\nimport java.util.HashSet;\nimport java.util.Set;\n\npublic class Main {\n\n    public static int lengthOfLongestSubstring(String s) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.hasNextLine() ? scanner.nextLine() : \"\";\n        System.out.println(lengthOfLongestSubstring(s));\n    }\n}\n",
    testCases: [
      {
            "input": "abcabcbb",
            "expected": "3"
      },
      {
            "input": "bbbbb",
            "expected": "1"
      },
      {
            "input": "pwwkew",
            "expected": "3"
      },
      {
            "input": "",
            "expected": "0"
      },
      {
            "input": "a",
            "expected": "1"
      },
      {
            "input": "ab",
            "expected": "2"
      },
      {
            "input": "aab",
            "expected": "2"
      },
      {
            "input": "dvdf",
            "expected": "3"
      },
      {
            "input": "tmmzuxt",
            "expected": "5"
      },
      {
            "input": "anviaj",
            "expected": "5"
      },
      {
            "input": "abcdef",
            "expected": "6"
      },
      {
            "input": "abba",
            "expected": "2"
      },
      {
            "input": "cdd",
            "expected": "2"
      },
      {
            "input": "longestsubstring",
            "expected": "8"
      },
      {
            "input": "123456123",
            "expected": "6"
      },
      {
            "input": "testingnonrepeating",
            "expected": "7"
      }
],
  },
  {
    id: 22,
    title: "Rotate Array",
    slug: "rotate-array",
    level: 3,
    difficulty: "Medium",
    category: "Arrays",
    xp: 75,
    points: 150,
    description: "Given an array of n integers, rotate the array to the right by k steps, where k is non-negative.",
    inputFormat: "First line contains n and k. Second line contains n space-separated integers.",
    outputFormat: "The rotated array as space-separated integers.",
    constraints: ["1 <= n <= 10^4","0 <= k <= 10^5","-10^4 <= nums[i] <= 10^4"],
    examples: [
      {
            "input": "7 3\n1 2 3 4 5 6 7",
            "output": "5 6 7 1 2 3 4"
      },
      {
            "input": "4 2\n-1 -100 3 99",
            "output": "3 99 -1 -100"
      }
],
    hint: "k can be reduced with k % n. You can reverse the whole array, then reverse the first k elements, then reverse the rest.",
    starterCode: "import java.util.Scanner;\n\npublic class Main {\n\n    public static void rotate(int[] nums, int k) {\n        // Write your code here\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int k = scanner.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) {\n            nums[i] = scanner.nextInt();\n        }\n        rotate(nums, k);\n        for (int i = 0; i < n; i++) {\n            System.out.print(nums[i] + (i == n - 1 ? \"\" : \" \"));\n        }\n        System.out.println();\n    }\n}\n",
    testCases: [
      {
            "input": "7 3\n1 2 3 4 5 6 7",
            "expected": "5 6 7 1 2 3 4"
      },
      {
            "input": "4 2\n-1 -100 3 99",
            "expected": "3 99 -1 -100"
      },
      {
            "input": "2 0\n1 2",
            "expected": "1 2"
      },
      {
            "input": "2 1\n1 2",
            "expected": "2 1"
      },
      {
            "input": "2 2\n1 2",
            "expected": "1 2"
      },
      {
            "input": "2 3\n1 2",
            "expected": "2 1"
      },
      {
            "input": "1 5\n10",
            "expected": "10"
      },
      {
            "input": "5 1\n1 2 3 4 5",
            "expected": "5 1 2 3 4"
      },
      {
            "input": "5 5\n1 2 3 4 5",
            "expected": "1 2 3 4 5"
      },
      {
            "input": "5 7\n1 2 3 4 5",
            "expected": "4 5 1 2 3"
      },
      {
            "input": "6 2\n9 8 7 6 5 4",
            "expected": "5 4 9 8 7 6"
      },
      {
            "input": "4 2\n0 0 0 1",
            "expected": "0 1 0 0"
      },
      {
            "input": "4 3\n-5 -10 -15 -20",
            "expected": "-10 -15 -20 -5"
      },
      {
            "input": "3 6\n100 200 300",
            "expected": "100 200 300"
      },
      {
            "input": "5 4\n5 4 3 2 1",
            "expected": "4 3 2 1 5"
      },
      {
            "input": "6 3\n1 3 5 7 9 11",
            "expected": "7 9 11 1 3 5"
      }
],
  },
  {
    id: 23,
    title: "Intersection of Two Arrays",
    slug: "intersection-of-two-arrays",
    level: 3,
    difficulty: "Medium",
    category: "HashSet",
    xp: 75,
    points: 150,
    description: "Given two integer arrays nums1 and nums2, return their intersection. Each element in the result must be unique and printed in ascending sorted order separated by spaces. If there is no common element, print 'none'.",
    inputFormat: "Line 1: length n of nums1. Line 2: n integers. Line 3: length m of nums2. Line 4: m integers.",
    outputFormat: "Unique common elements sorted in ascending order separated by space, or 'none'.",
    constraints: ["1 <= n, m <= 1000","0 <= nums1[i], nums2[i] <= 1000"],
    examples: [
      {
            "input": "4\n1 2 2 1\n2\n2 2",
            "output": "2"
      },
      {
            "input": "3\n4 9 5\n5\n9 4 9 8 4",
            "output": "4 9"
      }
],
    hint: "Put elements of nums1 into a HashSet, then check elements of nums2 against this set.",
    starterCode: "import java.util.Scanner;\nimport java.util.HashSet;\nimport java.util.Set;\nimport java.util.ArrayList;\nimport java.util.Collections;\nimport java.util.List;\n\npublic class Main {\n\n    public static void printIntersection(int[] nums1, int[] nums2) {\n        // Write your code here\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] nums1 = new int[n];\n        for (int i = 0; i < n; i++) nums1[i] = scanner.nextInt();\n\n        int m = scanner.nextInt();\n        int[] nums2 = new int[m];\n        for (int i = 0; i < m; i++) nums2[i] = scanner.nextInt();\n\n        printIntersection(nums1, nums2);\n    }\n}\n",
    testCases: [
      {
            "input": "4\n1 2 2 1\n2\n2 2",
            "expected": "2"
      },
      {
            "input": "3\n4 9 5\n5\n9 4 9 8 4",
            "expected": "4 9"
      },
      {
            "input": "3\n1 2 3\n3\n4 5 6",
            "expected": "none"
      },
      {
            "input": "1\n1\n1\n1",
            "expected": "1"
      },
      {
            "input": "1\n1\n1\n2",
            "expected": "none"
      },
      {
            "input": "4\n5 3 8 2\n4\n2 8 1 9",
            "expected": "2 8"
      },
      {
            "input": "3\n10 20 30\n3\n30 20 10",
            "expected": "10 20 30"
      },
      {
            "input": "3\n7 7 7\n1\n7",
            "expected": "7"
      },
      {
            "input": "5\n1 3 5 7 9\n5\n2 4 6 8 10",
            "expected": "none"
      },
      {
            "input": "5\n1 3 5 7 9\n2\n3 9",
            "expected": "3 9"
      },
      {
            "input": "4\n100 200 300 400\n3\n300 500 100",
            "expected": "100 300"
      },
      {
            "input": "1\n0\n1\n0",
            "expected": "0"
      },
      {
            "input": "5\n1 2 3 4 5\n5\n5 4 3 2 1",
            "expected": "1 2 3 4 5"
      },
      {
            "input": "3\n42 17 88\n3\n17 99 42",
            "expected": "17 42"
      },
      {
            "input": "4\n15 30 45 60\n3\n20 40 60",
            "expected": "60"
      },
      {
            "input": "4\n9 8 7 6\n4\n1 2 3 4",
            "expected": "none"
      }
],
  },
  {
    id: 24,
    title: "Trapping Rain Water",
    slug: "trapping-rain-water",
    level: 4,
    difficulty: "Hard",
    category: "Arrays",
    xp: 120,
    points: 250,
    description: "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
    inputFormat: "First line contains n. Second line contains n space-separated non-negative integers.",
    outputFormat: "A single integer representing the total trapped water units.",
    constraints: ["1 <= n <= 2 * 10^4","0 <= height[i] <= 10^5"],
    examples: [
      {
            "input": "12\n0 1 0 2 1 0 1 3 2 1 2 1",
            "output": "6"
      },
      {
            "input": "6\n4 2 0 3 2 5",
            "output": "9"
      }
],
    hint: "Use two pointers from left and right maintaining leftMax and rightMax.",
    starterCode: "import java.util.Scanner;\n\npublic class Main {\n\n    public static int trap(int[] height) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] height = new int[n];\n        for (int i = 0; i < n; i++) {\n            height[i] = scanner.nextInt();\n        }\n        System.out.println(trap(height));\n    }\n}\n",
    testCases: [
      {
            "input": "12\n0 1 0 2 1 0 1 3 2 1 2 1",
            "expected": "6"
      },
      {
            "input": "6\n4 2 0 3 2 5",
            "expected": "9"
      },
      {
            "input": "5\n1 2 3 4 5",
            "expected": "0"
      },
      {
            "input": "5\n5 4 3 2 1",
            "expected": "0"
      },
      {
            "input": "5\n3 0 2 0 4",
            "expected": "7"
      },
      {
            "input": "3\n2 0 2",
            "expected": "2"
      },
      {
            "input": "3\n0 2 0",
            "expected": "0"
      },
      {
            "input": "5\n5 1 1 1 5",
            "expected": "12"
      },
      {
            "input": "4\n0 0 0 0",
            "expected": "0"
      },
      {
            "input": "3\n4 2 3",
            "expected": "1"
      },
      {
            "input": "4\n5 4 1 2",
            "expected": "1"
      },
      {
            "input": "26\n6 4 2 0 3 2 0 3 1 4 5 3 2 7 5 3 0 1 2 1 3 4 6 8 1 3",
            "expected": "83"
      },
      {
            "input": "8\n3 1 2 4 0 1 3 2",
            "expected": "8"
      },
      {
            "input": "8\n0 3 0 1 0 2 0 4",
            "expected": "12"
      },
      {
            "input": "3\n10 0 10",
            "expected": "10"
      },
      {
            "input": "3\n1 0 1",
            "expected": "1"
      }
],
  },
  {
    id: 25,
    title: "Word Break",
    slug: "word-break",
    level: 5,
    difficulty: "Hard",
    category: "Dynamic Programming",
    xp: 120,
    points: 250,
    description: "Given a string s and a dictionary of words, return true if s can be segmented into a space-separated sequence of one or more dictionary words, and false otherwise. Words in the dictionary can be reused.",
    inputFormat: "Line 1: string s. Line 2: integer k. Line 3: k space-separated dictionary words.",
    outputFormat: "Print 'true' or 'false'.",
    constraints: ["1 <= s.length <= 300","1 <= k <= 1000","1 <= word.length <= 20"],
    examples: [
      {
            "input": "leetcode\n2\nleet code",
            "output": "true"
      },
      {
            "input": "applepenapple\n2\napple pen",
            "output": "true"
      },
      {
            "input": "catsandog\n5\ncats dog sand and cat",
            "output": "false"
      }
],
    hint: "Use dynamic programming where dp[i] indicates if the prefix s[0..i] can be segmented.",
    starterCode: "import java.util.Scanner;\nimport java.util.HashSet;\nimport java.util.Set;\n\npublic class Main {\n\n    public static boolean wordBreak(String s, Set<String> wordDict) {\n        // Write your code here\n        return false;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.next();\n        int k = scanner.nextInt();\n        Set<String> wordDict = new HashSet<>();\n        for (int i = 0; i < k; i++) {\n            wordDict.add(scanner.next());\n        }\n        System.out.println(wordBreak(s, wordDict));\n    }\n}\n",
    testCases: [
      {
            "input": "leetcode\n2\nleet code",
            "expected": "true"
      },
      {
            "input": "applepenapple\n2\napple pen",
            "expected": "true"
      },
      {
            "input": "catsandog\n5\ncats dog sand and cat",
            "expected": "false"
      },
      {
            "input": "cars\n3\ncar ca rs",
            "expected": "true"
      },
      {
            "input": "cb\n2\nc b",
            "expected": "true"
      },
      {
            "input": "a\n1\na",
            "expected": "true"
      },
      {
            "input": "a\n1\nb",
            "expected": "false"
      },
      {
            "input": "bb\n4\na b bbb bbbb",
            "expected": "true"
      },
      {
            "input": "goalspecial\n4\ngo goal goals special",
            "expected": "true"
      },
      {
            "input": "program\n2\npro gram",
            "expected": "true"
      },
      {
            "input": "codeclash\n2\ncode clash",
            "expected": "true"
      },
      {
            "input": "abcd\n4\na abc b cd",
            "expected": "true"
      },
      {
            "input": "pineapplepenapple\n5\napple pen applepen pine pineapple",
            "expected": "true"
      },
      {
            "input": "aaaaaaa\n2\naaaa aaa",
            "expected": "true"
      },
      {
            "input": "sanddog\n2\nsand dog",
            "expected": "true"
      },
      {
            "input": "mississippi\n4\nmiss is sip pi",
            "expected": "true"
      }
],
  },
  {
    id: 26,
    title: "Sliding Window Maximum",
    slug: "sliding-window-maximum",
    level: 5,
    difficulty: "Hard",
    category: "Queue",
    xp: 120,
    points: 250,
    description: "You are given an array of integers and a sliding window of size k moving from left to right. Return the max element in each window, printed space-separated.",
    inputFormat: "First line contains n and k. Second line contains n space-separated integers.",
    outputFormat: "Space-separated integers: maximums for each window.",
    constraints: ["1 <= n <= 10^5","1 <= k <= n","-10^4 <= nums[i] <= 10^4"],
    examples: [
      {
            "input": "8 3\n1 3 -1 -3 5 3 6 7",
            "output": "3 3 5 5 6 7"
      },
      {
            "input": "1 1\n1",
            "output": "1"
      }
],
    hint: "Use a Monotonic Deque storing indices in decreasing order of values.",
    starterCode: "import java.util.Scanner;\nimport java.util.Deque;\nimport java.util.ArrayDeque;\n\npublic class Main {\n\n    public static int[] maxSlidingWindow(int[] nums, int k) {\n        // Write your code here\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int k = scanner.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) {\n            nums[i] = scanner.nextInt();\n        }\n        int[] result = maxSlidingWindow(nums, k);\n        for (int i = 0; i < result.length; i++) {\n            System.out.print(result[i] + (i == result.length - 1 ? \"\" : \" \"));\n        }\n        System.out.println();\n    }\n}\n",
    testCases: [
      {
            "input": "8 3\n1 3 -1 -3 5 3 6 7",
            "expected": "3 3 5 5 6 7"
      },
      {
            "input": "1 1\n1",
            "expected": "1"
      },
      {
            "input": "2 1\n1 -1",
            "expected": "1 -1"
      },
      {
            "input": "2 2\n9 11",
            "expected": "11"
      },
      {
            "input": "2 2\n4 -2",
            "expected": "4"
      },
      {
            "input": "3 2\n7 2 4",
            "expected": "7 4"
      },
      {
            "input": "6 3\n1 3 1 2 0 5",
            "expected": "3 3 2 5"
      },
      {
            "input": "10 4\n10 9 8 7 6 5 4 3 2 1",
            "expected": "10 9 8 7 6 5 4"
      },
      {
            "input": "10 3\n1 2 3 4 5 6 7 8 9 10",
            "expected": "3 4 5 6 7 8 9 10"
      },
      {
            "input": "5 2\n5 5 5 5 5",
            "expected": "5 5 5 5"
      },
      {
            "input": "5 3\n-4 2 -5 3 6",
            "expected": "2 3 6"
      },
      {
            "input": "11 4\n2 1 3 4 6 3 8 9 10 12 56",
            "expected": "4 6 6 8 9 10 12 56"
      },
      {
            "input": "5 2\n100 -100 200 -200 300",
            "expected": "100 200 200 300"
      },
      {
            "input": "6 1\n3 3 5 5 6 7",
            "expected": "3 3 5 5 6 7"
      },
      {
            "input": "10 4\n8 5 10 7 9 4 15 12 90 13",
            "expected": "10 10 10 15 15 90 90"
      },
      {
            "input": "2 2\n1 2",
            "expected": "2"
      }
],
  },
  {
    "id": 27,
    "title": "Check Prime Number",
    "slug": "check-prime-number",
    "level": 1,
    "difficulty": "Easy",
    "category": "Basics",
    "xp": 50,
    "points": 100,
    "description": "Given an integer n, determine whether it is a prime number. A prime number is greater than 1 and has no positive divisors other than 1 and itself.",
    "inputFormat": "A single integer n.",
    "outputFormat": "Print true if n is prime, otherwise false.",
    "constraints": [
      "-10^6 <= n <= 10^9"
    ],
    "examples": [
      {
        "input": "7",
        "output": "true"
      },
      {
        "input": "12",
        "output": "false"
      }
    ],
    "hint": "Check divisibility only up to sqrt(n). Numbers <= 1 are not prime.",
    "starterCode": "import java.util.Scanner;\n\npublic class Main {\n\n    public static boolean isPrime(int n) {\n        // Write your code here\n        return false;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        System.out.println(isPrime(n));\n    }\n}\n",
    "testCases": [
      {
        "input": "7",
        "expected": "true"
      },
      {
        "input": "12",
        "expected": "false"
      },
      {
        "input": "1",
        "expected": "false"
      },
      {
        "input": "0",
        "expected": "false"
      },
      {
        "input": "-5",
        "expected": "false"
      },
      {
        "input": "2",
        "expected": "true"
      },
      {
        "input": "3",
        "expected": "true"
      },
      {
        "input": "4",
        "expected": "false"
      },
      {
        "input": "9",
        "expected": "false"
      },
      {
        "input": "17",
        "expected": "true"
      },
      {
        "input": "25",
        "expected": "false"
      },
      {
        "input": "97",
        "expected": "true"
      },
      {
        "input": "100",
        "expected": "false"
      },
      {
        "input": "997",
        "expected": "true"
      },
      {
        "input": "1000000007",
        "expected": "true"
      },
      {
        "input": "999999937",
        "expected": "true"
      }
    ]
  },
  {
    "id": 28,
    "title": "Move Zeroes to End",
    "slug": "move-zeroes",
    "level": 1,
    "difficulty": "Easy",
    "category": "Arrays",
    "xp": 60,
    "points": 110,
    "description": "Given an integer array nums, move all 0s to the end of the array while maintaining the relative order of the non-zero elements.",
    "inputFormat": "First line contains n. Second line contains n space-separated integers.",
    "outputFormat": "Print the updated array as n space-separated integers.",
    "constraints": [
      "1 <= n <= 10^4",
      "-10^5 <= nums[i] <= 10^5"
    ],
    "examples": [
      {
        "input": "5\n0 1 0 3 12",
        "output": "1 3 12 0 0"
      }
    ],
    "hint": "Use a write pointer to place non-zero elements at the front, then fill the rest with zeros.",
    "starterCode": "import java.util.Scanner;\n\npublic class Main {\n\n    public static void moveZeroes(int[] nums) {\n        // Write your code here\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = scanner.nextInt();\n        moveZeroes(nums);\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < n; i++) {\n            if (i > 0) sb.append(' ');\n            sb.append(nums[i]);\n        }\n        System.out.println(sb.toString());\n    }\n}\n",
    "testCases": [
      {
        "input": "5\n0 1 0 3 12",
        "expected": "1 3 12 0 0"
      },
      {
        "input": "1\n0",
        "expected": "0"
      },
      {
        "input": "1\n5",
        "expected": "5"
      },
      {
        "input": "4\n0 0 0 0",
        "expected": "0 0 0 0"
      },
      {
        "input": "4\n1 2 3 4",
        "expected": "1 2 3 4"
      },
      {
        "input": "6\n0 0 1 0 2 0",
        "expected": "1 2 0 0 0 0"
      },
      {
        "input": "5\n-1 0 -2 0 3",
        "expected": "-1 -2 3 0 0"
      },
      {
        "input": "7\n4 0 5 0 0 6 7",
        "expected": "4 5 6 7 0 0 0"
      },
      {
        "input": "3\n10 20 0",
        "expected": "10 20 0"
      },
      {
        "input": "3\n0 0 9",
        "expected": "9 0 0"
      },
      {
        "input": "6\n1 0 2 0 3 0",
        "expected": "1 2 3 0 0 0"
      },
      {
        "input": "5\n-5 0 5 0 -10",
        "expected": "-5 5 -10 0 0"
      }
    ]
  },
  {
    "id": 29,
    "title": "Fibonacci Number",
    "slug": "fibonacci-number",
    "level": 1,
    "difficulty": "Easy",
    "category": "Basics",
    "xp": 50,
    "points": 100,
    "description": "The Fibonacci sequence starts with F(0) = 0, F(1) = 1, and F(n) = F(n - 1) + F(n - 2) for n > 1. Given n, return F(n).",
    "inputFormat": "A single integer n.",
    "outputFormat": "A single integer: F(n).",
    "constraints": [
      "0 <= n <= 45"
    ],
    "examples": [
      {
        "input": "4",
        "output": "3"
      },
      {
        "input": "10",
        "output": "55"
      }
    ],
    "hint": "Use an iterative loop tracking the previous two values in O(n) time and O(1) space.",
    "starterCode": "import java.util.Scanner;\n\npublic class Main {\n\n    public static long fib(int n) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        System.out.println(fib(n));\n    }\n}\n",
    "testCases": [
      {
        "input": "0",
        "expected": "0"
      },
      {
        "input": "1",
        "expected": "1"
      },
      {
        "input": "2",
        "expected": "1"
      },
      {
        "input": "3",
        "expected": "2"
      },
      {
        "input": "4",
        "expected": "3"
      },
      {
        "input": "5",
        "expected": "5"
      },
      {
        "input": "6",
        "expected": "8"
      },
      {
        "input": "10",
        "expected": "55"
      },
      {
        "input": "15",
        "expected": "610"
      },
      {
        "input": "20",
        "expected": "6765"
      },
      {
        "input": "30",
        "expected": "832040"
      },
      {
        "input": "40",
        "expected": "102334155"
      },
      {
        "input": "45",
        "expected": "1134903170"
      }
    ]
  },
  {
    "id": 30,
    "title": "Second Largest Element",
    "slug": "second-largest-element",
    "level": 2,
    "difficulty": "Easy",
    "category": "Arrays",
    "xp": 75,
    "points": 125,
    "description": "Given an array of n integers, find the second largest distinct integer in the array. If no such element exists (e.g., all elements are equal), print -1.",
    "inputFormat": "First line contains n. Second line contains n space-separated integers.",
    "outputFormat": "A single integer: the second largest distinct value, or -1.",
    "constraints": [
      "1 <= n <= 10^5",
      "-10^9 <= nums[i] <= 10^9"
    ],
    "examples": [
      {
        "input": "5\n12 35 1 10 34",
        "output": "34"
      },
      {
        "input": "3\n10 10 10",
        "output": "-1"
      }
    ],
    "hint": "Track two variables: largest and secondLargest initialized to Long.MIN_VALUE, updating both carefully when encountering larger or intermediate distinct values.",
    "starterCode": "import java.util.Scanner;\n\npublic class Main {\n\n    public static int secondLargest(int[] nums) {\n        // Write your code here\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = scanner.nextInt();\n        System.out.println(secondLargest(nums));\n    }\n}\n",
    "testCases": [
      {
        "input": "5\n12 35 1 10 34",
        "expected": "34"
      },
      {
        "input": "3\n10 10 10",
        "expected": "-1"
      },
      {
        "input": "1\n42",
        "expected": "-1"
      },
      {
        "input": "2\n5 10",
        "expected": "5"
      },
      {
        "input": "2\n-5 -2",
        "expected": "-5"
      },
      {
        "input": "4\n-10 -20 -30 -40",
        "expected": "-20"
      },
      {
        "input": "6\n5 5 4 4 3 3",
        "expected": "4"
      },
      {
        "input": "5\n1 2 3 4 5",
        "expected": "4"
      },
      {
        "input": "5\n5 4 3 2 1",
        "expected": "4"
      },
      {
        "input": "4\n0 -1 -1 0",
        "expected": "-1"
      },
      {
        "input": "6\n100 99 100 98 99 97",
        "expected": "99"
      },
      {
        "input": "3\n-1000000000 0 1000000000",
        "expected": "0"
      }
    ]
  },
  {
    "id": 31,
    "title": "Majority Element",
    "slug": "majority-element",
    "level": 2,
    "difficulty": "Easy",
    "category": "HashMap",
    "xp": 75,
    "points": 125,
    "description": "Given an array nums of size n, return the majority element. The majority element is the element that appears strictly more than n / 2 times. You may assume that a majority element always exists.",
    "inputFormat": "First line contains n. Second line contains n space-separated integers.",
    "outputFormat": "A single integer: the majority element.",
    "constraints": [
      "1 <= n <= 5 * 10^4",
      "-10^9 <= nums[i] <= 10^9"
    ],
    "examples": [
      {
        "input": "7\n2 2 1 1 1 2 2",
        "output": "2"
      }
    ],
    "hint": "Try Boyer-Moore Voting Algorithm for O(n) time and O(1) space, or count frequencies with a HashMap.",
    "starterCode": "import java.util.Scanner;\n\npublic class Main {\n\n    public static int majorityElement(int[] nums) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = scanner.nextInt();\n        System.out.println(majorityElement(nums));\n    }\n}\n",
    "testCases": [
      {
        "input": "7\n2 2 1 1 1 2 2",
        "expected": "2"
      },
      {
        "input": "3\n3 2 3",
        "expected": "3"
      },
      {
        "input": "1\n9",
        "expected": "9"
      },
      {
        "input": "5\n1 1 1 2 3",
        "expected": "1"
      },
      {
        "input": "5\n-1 -1 2 -1 3",
        "expected": "-1"
      },
      {
        "input": "6\n4 4 4 4 1 2",
        "expected": "4"
      },
      {
        "input": "7\n6 5 5 6 5 5 6",
        "expected": "5"
      },
      {
        "input": "5\n0 0 0 1 2",
        "expected": "0"
      },
      {
        "input": "9\n7 7 5 7 5 1 5 7 7",
        "expected": "7"
      },
      {
        "input": "3\n-100 50 -100",
        "expected": "-100"
      },
      {
        "input": "4\n8 8 8 2",
        "expected": "8"
      },
      {
        "input": "5\n10 20 10 20 10",
        "expected": "10"
      }
    ]
  },
  {
    "id": 32,
    "title": "Product of Array Except Self",
    "slug": "product-except-self",
    "level": 2,
    "difficulty": "Medium",
    "category": "Arrays",
    "xp": 100,
    "points": 150,
    "description": "Given an integer array nums, return an array answer such that answer[i] is equal to the product of all elements of nums except nums[i], without using division.",
    "inputFormat": "First line contains n. Second line contains n space-separated integers.",
    "outputFormat": "Print n space-separated integers.",
    "constraints": [
      "2 <= n <= 10^4",
      "-30 <= nums[i] <= 30",
      "The product fits in a 32-bit integer."
    ],
    "examples": [
      {
        "input": "4\n1 2 3 4",
        "output": "24 12 8 6"
      }
    ],
    "hint": "Compute prefix products from left to right, then multiply by suffix products from right to left.",
    "starterCode": "import java.util.Scanner;\n\npublic class Main {\n\n    public static int[] productExceptSelf(int[] nums) {\n        // Write your code here\n        return new int[nums.length];\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = scanner.nextInt();\n        int[] res = productExceptSelf(nums);\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < res.length; i++) {\n            if (i > 0) sb.append(' ');\n            sb.append(res[i]);\n        }\n        System.out.println(sb.toString());\n    }\n}\n",
    "testCases": [
      {
        "input": "4\n1 2 3 4",
        "expected": "24 12 8 6"
      },
      {
        "input": "5\n-1 1 0 -3 3",
        "expected": "0 0 9 0 0"
      },
      {
        "input": "2\n5 10",
        "expected": "10 5"
      },
      {
        "input": "3\n0 0 5",
        "expected": "0 0 0"
      },
      {
        "input": "4\n2 2 2 2",
        "expected": "8 8 8 8"
      },
      {
        "input": "5\n-2 -3 -4 -5 -6",
        "expected": "360 240 180 144 120"
      },
      {
        "input": "3\n1 0 3",
        "expected": "0 3 0"
      },
      {
        "input": "6\n1 2 3 4 5 6",
        "expected": "720 360 240 180 144 120"
      },
      {
        "input": "4\n-1 -1 -1 -1",
        "expected": "-1 -1 -1 -1"
      },
      {
        "input": "5\n3 1 4 1 5",
        "expected": "20 60 15 60 12"
      },
      {
        "input": "4\n10 0 0 2",
        "expected": "0 0 0 0"
      },
      {
        "input": "4\n7 -2 3 -1",
        "expected": "6 -21 14 -42"
      }
    ]
  },
  {
    "id": 33,
    "title": "Container With Most Water",
    "slug": "container-with-most-water",
    "level": 3,
    "difficulty": "Medium",
    "category": "Arrays",
    "xp": 125,
    "points": 175,
    "description": "Given n non-negative integers height[0..n-1] representing vertical lines on the x-axis, find two lines that together with the x-axis form a container that holds the most water. Return the maximum area.",
    "inputFormat": "First line contains n. Second line contains n space-separated non-negative integers.",
    "outputFormat": "A single integer: maximum water area.",
    "constraints": [
      "2 <= n <= 10^5",
      "0 <= height[i] <= 10^4"
    ],
    "examples": [
      {
        "input": "9\n1 8 6 2 5 4 8 3 7",
        "output": "49"
      }
    ],
    "hint": "Start with two pointers at both ends and always move the pointer with the shorter line inward.",
    "starterCode": "import java.util.Scanner;\n\npublic class Main {\n\n    public static int maxArea(int[] height) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] height = new int[n];\n        for (int i = 0; i < n; i++) height[i] = scanner.nextInt();\n        System.out.println(maxArea(height));\n    }\n}\n",
    "testCases": [
      {
        "input": "9\n1 8 6 2 5 4 8 3 7",
        "expected": "49"
      },
      {
        "input": "2\n1 1",
        "expected": "1"
      },
      {
        "input": "2\n0 10",
        "expected": "0"
      },
      {
        "input": "5\n4 3 2 1 4",
        "expected": "16"
      },
      {
        "input": "6\n1 2 4 3 2 1",
        "expected": "6"
      },
      {
        "input": "4\n1 2 1 2",
        "expected": "4"
      },
      {
        "input": "7\n2 3 4 5 18 17 6",
        "expected": "17"
      },
      {
        "input": "5\n10 9 8 7 6",
        "expected": "24"
      },
      {
        "input": "5\n6 7 8 9 10",
        "expected": "24"
      },
      {
        "input": "4\n0 0 0 0",
        "expected": "0"
      },
      {
        "input": "6\n5 5 5 5 5 5",
        "expected": "25"
      },
      {
        "input": "8\n3 9 3 4 7 2 12 6",
        "expected": "45"
      }
    ]
  },
  {
    "id": 34,
    "title": "Group Anagrams Count",
    "slug": "group-anagrams-count",
    "level": 3,
    "difficulty": "Medium",
    "category": "HashMap",
    "xp": 125,
    "points": 175,
    "description": "Given n lowercase strings, group all anagrams together and return the total number of distinct anagram groups.",
    "inputFormat": "First line contains n. Second line contains n space-separated lowercase words.",
    "outputFormat": "A single integer: the count of distinct anagram groups.",
    "constraints": [
      "1 <= n <= 10^4",
      "1 <= word.length <= 50"
    ],
    "examples": [
      {
        "input": "6\neat tea tan ate nat bat",
        "output": "3"
      }
    ],
    "hint": "Sort each word's characters (or build a frequency signature string) and store unique keys in a HashSet.",
    "starterCode": "import java.util.Scanner;\nimport java.util.Arrays;\nimport java.util.HashSet;\n\npublic class Main {\n\n    public static int countAnagramGroups(String[] words) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        String[] words = new String[n];\n        for (int i = 0; i < n; i++) words[i] = scanner.next();\n        System.out.println(countAnagramGroups(words));\n    }\n}\n",
    "testCases": [
      {
        "input": "6\neat tea tan ate nat bat",
        "expected": "3"
      },
      {
        "input": "1\na",
        "expected": "1"
      },
      {
        "input": "4\nab ba cd dc",
        "expected": "2"
      },
      {
        "input": "5\nabc acb bac bca cab",
        "expected": "1"
      },
      {
        "input": "4\ncat dog bird fish",
        "expected": "4"
      },
      {
        "input": "6\nlisten silent enlist google gogole inlets",
        "expected": "2"
      },
      {
        "input": "3\na aa aaa",
        "expected": "3"
      },
      {
        "input": "5\nrat tar art star tars",
        "expected": "2"
      },
      {
        "input": "4\nx x x x",
        "expected": "1"
      },
      {
        "input": "6\nabc def ghi jkl mno pqr",
        "expected": "6"
      },
      {
        "input": "5\nloop pool polo lopo slow",
        "expected": "2"
      },
      {
        "input": "4\ndusty study state taste",
        "expected": "2"
      }
    ]
  },
  {
    "id": 35,
    "title": "Coin Change Minimum",
    "slug": "coin-change-minimum",
    "level": 3,
    "difficulty": "Medium",
    "category": "Dynamic Programming",
    "xp": 150,
    "points": 200,
    "description": "You are given coin denominations and a target amount. Return the fewest number of coins needed to make up that amount. If that amount cannot be made up, return -1.",
    "inputFormat": "First line contains n and amount. Second line contains n space-separated coin denominations.",
    "outputFormat": "A single integer: minimum number of coins, or -1.",
    "constraints": [
      "1 <= n <= 12",
      "1 <= coins[i] <= 10^4",
      "0 <= amount <= 10^4"
    ],
    "examples": [
      {
        "input": "3 11\n1 2 5",
        "output": "3"
      },
      {
        "input": "1 3\n2",
        "output": "-1"
      }
    ],
    "hint": "Bottom-up DP: dp[a] = min(dp[a], 1 + dp[a - coin]) initialized with amount + 1.",
    "starterCode": "import java.util.Scanner;\nimport java.util.Arrays;\n\npublic class Main {\n\n    public static int coinChange(int[] coins, int amount) {\n        // Write your code here\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int amount = scanner.nextInt();\n        int[] coins = new int[n];\n        for (int i = 0; i < n; i++) coins[i] = scanner.nextInt();\n        System.out.println(coinChange(coins, amount));\n    }\n}\n",
    "testCases": [
      {
        "input": "3 11\n1 2 5",
        "expected": "3"
      },
      {
        "input": "1 3\n2",
        "expected": "-1"
      },
      {
        "input": "1 0\n1",
        "expected": "0"
      },
      {
        "input": "3 6\n1 3 4",
        "expected": "2"
      },
      {
        "input": "4 27\n2 5 10 1",
        "expected": "4"
      },
      {
        "input": "2 7\n3 5",
        "expected": "-1"
      },
      {
        "input": "3 63\n1 5 10",
        "expected": "9"
      },
      {
        "input": "4 100\n1 5 10 25",
        "expected": "4"
      },
      {
        "input": "2 11\n4 6",
        "expected": "-1"
      },
      {
        "input": "3 30\n5 10 25",
        "expected": "2"
      },
      {
        "input": "3 14\n2 6 8",
        "expected": "2"
      },
      {
        "input": "3 15\n2 6 8",
        "expected": "-1"
      }
    ]
  },
  {
    "id": 36,
    "title": "Longest Palindromic Substring Length",
    "slug": "longest-palindromic-substring-length",
    "level": 3,
    "difficulty": "Medium",
    "category": "Strings",
    "xp": 130,
    "points": 180,
    "description": "Given a string s, find and return the length of the longest palindromic substring within s.",
    "inputFormat": "One line containing a non-empty string s.",
    "outputFormat": "A single integer: the length of the longest palindromic substring.",
    "constraints": [
      "1 <= s.length <= 1000"
    ],
    "examples": [
      {
        "input": "babad",
        "output": "3"
      },
      {
        "input": "cbbd",
        "output": "2"
      }
    ],
    "hint": "Expand around each center (both odd-length i and even-length i, i+1) in O(n^2) time and O(1) space.",
    "starterCode": "import java.util.Scanner;\n\npublic class Main {\n\n    public static int longestPalindromeLength(String s) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        System.out.println(longestPalindromeLength(s));\n    }\n}\n",
    "testCases": [
      {
        "input": "babad",
        "expected": "3"
      },
      {
        "input": "cbbd",
        "expected": "2"
      },
      {
        "input": "a",
        "expected": "1"
      },
      {
        "input": "ac",
        "expected": "1"
      },
      {
        "input": "racecar",
        "expected": "7"
      },
      {
        "input": "bananas",
        "expected": "5"
      },
      {
        "input": "forgeeksskeegfor",
        "expected": "10"
      },
      {
        "input": "abacdfgdcaba",
        "expected": "3"
      },
      {
        "input": "aaaaaaa",
        "expected": "7"
      },
      {
        "input": "abcdefg",
        "expected": "1"
      },
      {
        "input": "abbcccbbbcaaccbababcbcabca",
        "expected": "7"
      },
      {
        "input": "madamimadam",
        "expected": "11"
      }
    ]
  },
  {
    "id": 37,
    "title": "Edit Distance",
    "slug": "edit-distance",
    "level": 4,
    "difficulty": "Hard",
    "category": "Dynamic Programming",
    "xp": 200,
    "points": 300,
    "description": "Given two strings word1 and word2, return the minimum number of operations (insert a character, delete a character, or replace a character) required to convert word1 to word2.",
    "inputFormat": "Two lines: first line is word1, second line is word2.",
    "outputFormat": "A single integer: the minimum edit distance.",
    "constraints": [
      "0 <= word1.length, word2.length <= 500"
    ],
    "examples": [
      {
        "input": "horse\nros",
        "output": "3"
      },
      {
        "input": "intention\nexecution",
        "output": "5"
      }
    ],
    "hint": "Use a 2D DP table where dp[i][j] represents the edit distance between word1[0..i-1] and word2[0..j-1].",
    "starterCode": "import java.util.Scanner;\n\npublic class Main {\n\n    public static int minDistance(String word1, String word2) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String word1 = scanner.hasNextLine() ? scanner.nextLine() : \"\";\n        String word2 = scanner.hasNextLine() ? scanner.nextLine() : \"\";\n        System.out.println(minDistance(word1, word2));\n    }\n}\n",
    "testCases": [
      {
        "input": "horse\nros",
        "expected": "3"
      },
      {
        "input": "intention\nexecution",
        "expected": "5"
      },
      {
        "input": "abc\nabc",
        "expected": "0"
      },
      {
        "input": "\nabc",
        "expected": "3"
      },
      {
        "input": "abc\n",
        "expected": "3"
      },
      {
        "input": "a\nb",
        "expected": "1"
      },
      {
        "input": "kitten\nsitting",
        "expected": "3"
      },
      {
        "input": "sunday\nsaturday",
        "expected": "3"
      },
      {
        "input": "algorithm\naltruistic",
        "expected": "6"
      },
      {
        "input": "code\nclash",
        "expected": "4"
      },
      {
        "input": "distance\nspringbok",
        "expected": "9"
      },
      {
        "input": "pneumonoultramicroscopicsilicovolcanoconiosis\nultramicroscopically",
        "expected": "27"
      }
    ]
  },
  {
    "id": 38,
    "title": "Median of Two Sorted Arrays",
    "slug": "median-of-two-sorted-arrays",
    "level": 4,
    "difficulty": "Hard",
    "category": "Arrays",
    "xp": 220,
    "points": 320,
    "description": "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays formatted to 1 decimal place (e.g. 2.0 or 2.5).",
    "inputFormat": "First line: m and n. Second line: m sorted integers (if m > 0). Third line: n sorted integers (if n > 0).",
    "outputFormat": "A floating-point number formatted to 1 decimal place.",
    "constraints": [
      "0 <= m, n <= 1000",
      "1 <= m + n <= 2000",
      "-10^6 <= nums1[i], nums2[i] <= 10^6"
    ],
    "examples": [
      {
        "input": "2 1\n1 3\n2",
        "output": "2.0"
      },
      {
        "input": "2 2\n1 2\n3 4",
        "output": "2.5"
      }
    ],
    "hint": "Binary search on the smaller array to partition both arrays into left and right halves of equal size in O(log(min(m, n))).",
    "starterCode": "import java.util.Scanner;\nimport java.util.Locale;\n\npublic class Main {\n\n    public static double findMedianSortedArrays(int[] nums1, int[] nums2) {\n        // Write your code here\n        return 0.0;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int m = scanner.nextInt();\n        int n = scanner.nextInt();\n        int[] nums1 = new int[m];\n        for (int i = 0; i < m; i++) nums1[i] = scanner.nextInt();\n        int[] nums2 = new int[n];\n        for (int i = 0; i < n; i++) nums2[i] = scanner.nextInt();\n        System.out.printf(Locale.US, \"%.1f%n\", findMedianSortedArrays(nums1, nums2));\n    }\n}\n",
    "testCases": [
      {
        "input": "2 1\n1 3\n2",
        "expected": "2.0"
      },
      {
        "input": "2 2\n1 2\n3 4",
        "expected": "2.5"
      },
      {
        "input": "0 1\n\n5",
        "expected": "5.0"
      },
      {
        "input": "2 0\n2 4\n",
        "expected": "3.0"
      },
      {
        "input": "2 2\n0 0\n0 0",
        "expected": "0.0"
      },
      {
        "input": "3 3\n1 3 5\n2 4 6",
        "expected": "3.5"
      },
      {
        "input": "3 4\n-5 -3 -1\n0 2 4 6",
        "expected": "0.0"
      },
      {
        "input": "4 2\n1 2 6 7\n3 4",
        "expected": "3.5"
      },
      {
        "input": "1 4\n100\n1 2 3 4",
        "expected": "3.0"
      },
      {
        "input": "5 5\n1 2 3 4 5\n6 7 8 9 10",
        "expected": "5.5"
      },
      {
        "input": "3 2\n10 20 30\n15 25",
        "expected": "20.0"
      },
      {
        "input": "2 2\n-10 -5\n-3 -1",
        "expected": "-4.0"
      }
    ]
  },
  {
    "id": 39,
    "title": "Longest Increasing Subsequence",
    "slug": "longest-increasing-subsequence",
    "level": 4,
    "difficulty": "Hard",
    "category": "Dynamic Programming",
    "xp": 180,
    "points": 275,
    "description": "Given an integer array nums, return the length of the longest strictly increasing subsequence.",
    "inputFormat": "First line contains n. Second line contains n space-separated integers.",
    "outputFormat": "A single integer: the length of the longest strictly increasing subsequence.",
    "constraints": [
      "1 <= n <= 2500",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "examples": [
      {
        "input": "8\n10 9 2 5 3 7 101 18",
        "output": "4"
      }
    ],
    "hint": "Maintain a tails array with binary search for O(n log n), or use O(n^2) DP.",
    "starterCode": "import java.util.Scanner;\n\npublic class Main {\n\n    public static int lengthOfLIS(int[] nums) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = scanner.nextInt();\n        System.out.println(lengthOfLIS(nums));\n    }\n}\n",
    "testCases": [
      {
        "input": "8\n10 9 2 5 3 7 101 18",
        "expected": "4"
      },
      {
        "input": "6\n0 1 0 3 2 3",
        "expected": "4"
      },
      {
        "input": "7\n7 7 7 7 7 7 7",
        "expected": "1"
      },
      {
        "input": "1\n42",
        "expected": "1"
      },
      {
        "input": "5\n5 4 3 2 1",
        "expected": "1"
      },
      {
        "input": "5\n1 2 3 4 5",
        "expected": "5"
      },
      {
        "input": "9\n3 10 2 1 20 4 6 7 8",
        "expected": "5"
      },
      {
        "input": "6\n-5 -2 -3 0 4 2",
        "expected": "4"
      },
      {
        "input": "10\n1 3 6 7 9 4 10 5 6 12",
        "expected": "7"
      },
      {
        "input": "4\n4 10 4 3",
        "expected": "2"
      },
      {
        "input": "7\n10 22 9 33 21 50 41",
        "expected": "4"
      },
      {
        "input": "6\n-10 -5 -8 -3 -2 -1",
        "expected": "5"
      }
    ]
  },
  {
    "id": 40,
    "title": "Largest Rectangle in Histogram",
    "slug": "largest-rectangle-histogram",
    "level": 5,
    "difficulty": "Hard",
    "category": "Stack",
    "xp": 220,
    "points": 320,
    "description": "Given an array of integers heights representing the histogram's bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.",
    "inputFormat": "First line contains n. Second line contains n space-separated non-negative integers.",
    "outputFormat": "A single integer: the maximum rectangular area.",
    "constraints": [
      "1 <= n <= 10^5",
      "0 <= heights[i] <= 10^4"
    ],
    "examples": [
      {
        "input": "6\n2 1 5 6 2 3",
        "output": "10"
      }
    ],
    "hint": "Use a monotonic increasing stack of bar indices to compute the max area whenever a shorter bar appears.",
    "starterCode": "import java.util.Scanner;\nimport java.util.ArrayDeque;\nimport java.util.Deque;\n\npublic class Main {\n\n    public static int largestRectangleArea(int[] heights) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] heights = new int[n];\n        for (int i = 0; i < n; i++) heights[i] = scanner.nextInt();\n        System.out.println(largestRectangleArea(heights));\n    }\n}\n",
    "testCases": [
      {
        "input": "6\n2 1 5 6 2 3",
        "expected": "10"
      },
      {
        "input": "2\n2 4",
        "expected": "4"
      },
      {
        "input": "1\n5",
        "expected": "5"
      },
      {
        "input": "1\n0",
        "expected": "0"
      },
      {
        "input": "5\n1 1 1 1 1",
        "expected": "5"
      },
      {
        "input": "5\n1 2 3 4 5",
        "expected": "9"
      },
      {
        "input": "5\n5 4 3 2 1",
        "expected": "9"
      },
      {
        "input": "4\n0 9 0 9",
        "expected": "9"
      },
      {
        "input": "7\n6 2 5 4 5 1 6",
        "expected": "12"
      },
      {
        "input": "6\n4 2 0 3 2 5",
        "expected": "6"
      },
      {
        "input": "5\n3 6 5 7 4",
        "expected": "16"
      },
      {
        "input": "6\n2 1 2 3 1 2",
        "expected": "6"
      }
    ]
  },
  {
    "id": 41,
    "title": "Subarray Sum Equals K",
    "slug": "subarray-sum-equals-k",
    "level": 5,
    "difficulty": "Hard",
    "category": "HashMap",
    "xp": 190,
    "points": 280,
    "description": "Given an array of integers nums and an integer k, return the total number of continuous subarrays whose sum equals k.",
    "inputFormat": "First line contains n and k. Second line contains n space-separated integers.",
    "outputFormat": "A single integer: the number of subarrays summing to k.",
    "constraints": [
      "1 <= n <= 2 * 10^4",
      "-1000 <= nums[i] <= 1000",
      "-10^7 <= k <= 10^7"
    ],
    "examples": [
      {
        "input": "3 2\n1 1 1",
        "output": "2"
      }
    ],
    "hint": "Track running prefix sums in a HashMap<Integer, Integer> and add count.getOrDefault(sum - k, 0) at each step.",
    "starterCode": "import java.util.Scanner;\nimport java.util.HashMap;\n\npublic class Main {\n\n    public static int subarraySum(int[] nums, int k) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int k = scanner.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = scanner.nextInt();\n        System.out.println(subarraySum(nums, k));\n    }\n}\n",
    "testCases": [
      {
        "input": "3 2\n1 1 1",
        "expected": "2"
      },
      {
        "input": "3 3\n1 2 3",
        "expected": "2"
      },
      {
        "input": "1 0\n0",
        "expected": "1"
      },
      {
        "input": "1 5\n5",
        "expected": "1"
      },
      {
        "input": "1 5\n3",
        "expected": "0"
      },
      {
        "input": "5 0\n0 0 0 0 0",
        "expected": "15"
      },
      {
        "input": "5 3\n1 -1 1 2 1",
        "expected": "4"
      },
      {
        "input": "6 7\n3 4 7 2 -3 1",
        "expected": "3"
      },
      {
        "input": "4 -2\n-1 -1 1 -2",
        "expected": "3"
      },
      {
        "input": "7 5\n1 2 2 1 1 3 2",
        "expected": "4"
      },
      {
        "input": "5 10\n5 5 -5 5 5",
        "expected": "4"
      },
      {
        "input": "4 0\n1 -1 2 -2",
        "expected": "3"
      }
    ]
  },
];


export function getChallengeBySlug(slug, customChallenges = []) {
  return (
    CHALLENGES.find((c) => c.slug === slug) ||
    customChallenges.find((c) => c.slug === slug)
  );
}

export function levelForXp(xp) {
  let current = LEVELS[0];
  for (const lvl of LEVELS) {
    if (xp >= lvl.xpRequired) current = lvl;
  }
  return current;
}

export function nextLevelForXp(xp) {
  const current = levelForXp(xp);
  return LEVELS.find((lvl) => lvl.level === current.level + 1) || null;
}
